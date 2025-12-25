import { getPrefs, PrefKeys, PrefsNames, clamp, formatMMSS, NotificationUtil, WidgetUtil } from '../../common/Utilities';
import { FocusDao } from '../Common/FocusDao';

export type Phase = 'focus' | 'break';
export type Status = 'idle' | 'running' | 'paused';

export interface TimerSnapshot {
  status: Status;
  phase: Phase;
  startTs: number;
  durationSec: number;
  pausedAtTs: number;
  pausedMs: number;
}

function defaultSnapshot(): TimerSnapshot {
  return {
    status: 'idle',
    phase: 'focus',
    startTs: 0,
    durationSec: 25 * 60,
    pausedAtTs: 0,
    pausedMs: 0
  };
}

export class FocusTimer {
  snapshot: TimerSnapshot = defaultSnapshot();

  async load(): Promise<void> {
    const p = await getPrefs(PrefsNames.TIMER);
    // 修复：使用 getSync
    const raw = p.getSync(PrefKeys.TIMER_SNAPSHOT, '') as string;
    if (!raw) return;

    try {
      const obj = JSON.parse(raw);
      this.snapshot = { ...defaultSnapshot(), ...obj };
    } catch (e) {}
  }

  async save(): Promise<void> {
    const p = await getPrefs(PrefsNames.TIMER);
    p.putSync(PrefKeys.TIMER_SNAPSHOT, JSON.stringify(this.snapshot));
    await p.flush();
  }

  remainingSec(now: number = Date.now()): number {
    const s = this.snapshot;
    if (s.status === 'idle') return s.durationSec;
    let elapsedMs = 0;
    if (s.status === 'running') elapsedMs = now - s.startTs - s.pausedMs;
    else elapsedMs = s.pausedAtTs - s.startTs - s.pausedMs;
    return Math.max(0, s.durationSec - Math.floor(elapsedMs / 1000));
  }

  pretty(now: number = Date.now()): string {
    return formatMMSS(this.remainingSec(now));
  }

  async start(phase: Phase, durationMin: number): Promise<void> {
    const dur = clamp(Math.floor(durationMin), 1, 180) * 60;
    this.snapshot = {
      status: 'running',
      phase,
      startTs: Date.now(),
      durationSec: dur,
      pausedAtTs: 0,
      pausedMs: 0
    };
    await this.save();
  }

  async pause(): Promise<void> {
    if (this.snapshot.status !== 'running') return;
    this.snapshot.status = 'paused';
    this.snapshot.pausedAtTs = Date.now();
    await this.save();
  }

  async resume(): Promise<void> {
    if (this.snapshot.status !== 'paused') return;
    this.snapshot.pausedMs += Math.max(0, Date.now() - this.snapshot.pausedAtTs);
    this.snapshot.pausedAtTs = 0;
    this.snapshot.status = 'running';
    await this.save();
  }

  async stop(): Promise<void> {
    this.snapshot = defaultSnapshot();
    await this.save();
  }
}

export class FocusModel {
  timer: FocusTimer = new FocusTimer();
  focusMin: number = 25;
  breakMin: number = 5;
  allowWater: boolean = true;
  allowStand: boolean = true;
  allowTaskDue: boolean = true;
  allowedTabs: number[] = [2, 3];

  async loadSettings(): Promise<void> {
    const p = await getPrefs(PrefsNames.APP);
    // 修复：使用 getSync
    this.focusMin = Number(p.getSync(PrefKeys.FOCUS_MIN, 25));
    this.breakMin = Number(p.getSync(PrefKeys.BREAK_MIN, 5));
    this.allowWater = !!p.getSync(PrefKeys.FOCUS_ALLOW_WATER, true);
    this.allowStand = !!p.getSync(PrefKeys.FOCUS_ALLOW_STAND, true);
    this.allowTaskDue = !!p.getSync(PrefKeys.FOCUS_ALLOW_TASK_DUE, true);
    const rawTabs = p.getSync(PrefKeys.FOCUS_ALLOWED_TABS, '[2,3]') as string;
    try {
      const arr = JSON.parse(rawTabs);
      this.allowedTabs = Array.isArray(arr) ? arr.map(Number) : [2, 3];
    } catch {
      this.allowedTabs = [2, 3];
    }
  }

  async saveSettings(): Promise<void> {
    const p = await getPrefs(PrefsNames.APP);
    p.putSync(PrefKeys.FOCUS_MIN, this.focusMin);
    p.putSync(PrefKeys.BREAK_MIN, this.breakMin);
    p.putSync(PrefKeys.FOCUS_ALLOW_WATER, this.allowWater);
    p.putSync(PrefKeys.FOCUS_ALLOW_STAND, this.allowStand);
    p.putSync(PrefKeys.FOCUS_ALLOW_TASK_DUE, this.allowTaskDue);
    p.putSync(PrefKeys.FOCUS_ALLOWED_TABS, JSON.stringify(this.allowedTabs));
    await p.flush();
  }

  async init(): Promise<void> {
    await this.loadSettings();
    await this.timer.load();
  }

  currentStatusText(): string {
    const s = this.timer.snapshot;
    if (s.status === 'idle') return '空闲';
    if (s.status === 'paused') return '暂停';
    return s.phase === 'focus' ? '专注中' : '休息中';
  }

  async startFocus(): Promise<void> {
    await this.timer.start('focus', this.focusMin);
    await NotificationUtil.publishSimple('元气节奏', '开始专注！');
  }

  async pauseOrResume(): Promise<void> {
    if (this.timer.snapshot.status === 'running') await this.timer.pause();
    else if (this.timer.snapshot.status === 'paused') await this.timer.resume();
  }

  async stop(): Promise<void> {
    await this.timer.stop();
  }

  async checkFinishAndHandle(): Promise<boolean> {
    const s = this.timer.snapshot;
    if (s.status !== 'running') return false;
    if (this.timer.remainingSec() > 0) return false;

    const endTs = Date.now();
    if (s.startTs > 0) await FocusDao.addSession(s.phase, s.startTs, endTs);

    if (s.phase === 'focus') {
      await NotificationUtil.publishSimple('番茄完成', '休息一下！');
      await this.timer.start('break', this.breakMin);
    } else {
      await NotificationUtil.publishSimple('休息结束', '继续专注！');
      await this.timer.stop();
    }
    return true;
  }

  async syncWidget(todayFocusMin: number): Promise<void> {
    const s = this.timer.snapshot;
    let status: any = 'idle';
    if (s.status === 'paused') status = 'paused';
    else if (s.status === 'running') status = s.phase;
    await WidgetUtil.setWidgetState(status, this.timer.remainingSec(), todayFocusMin);
    await WidgetUtil.updateAllWidgets();
  }
}
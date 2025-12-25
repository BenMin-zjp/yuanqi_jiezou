import { getPrefs, PrefKeys, PrefsNames, clamp, formatMMSS, NotificationUtil, WidgetUtil } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/common/Utilities";
import { FocusDao } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/pages/Common/FocusDao";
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
        const o12 = await getPrefs(PrefsNames.TIMER);
        const p12 = o12.getSync(PrefKeys.TIMER_SNAPSHOT, '') as string;
        if (!p12)
            return;
        try {
            const r12 = JSON.parse(p12);
            this.snapshot = { ...defaultSnapshot(), ...r12 };
        }
        catch (q12) { }
    }
    async save(): Promise<void> {
        const n12 = await getPrefs(PrefsNames.TIMER);
        n12.putSync(PrefKeys.TIMER_SNAPSHOT, JSON.stringify(this.snapshot));
        await n12.flush();
    }
    remainingSec(k12: number = Date.now()): number {
        const l12 = this.snapshot;
        if (l12.status === 'idle')
            return l12.durationSec;
        let m12 = 0;
        if (l12.status === 'running')
            m12 = k12 - l12.startTs - l12.pausedMs;
        else
            m12 = l12.pausedAtTs - l12.startTs - l12.pausedMs;
        return Math.max(0, l12.durationSec - Math.floor(m12 / 1000));
    }
    pretty(j12: number = Date.now()): string {
        return formatMMSS(this.remainingSec(j12));
    }
    async start(g12: Phase, h12: number): Promise<void> {
        const i12 = clamp(Math.floor(h12), 1, 180) * 60;
        this.snapshot = {
            status: 'running',
            phase: g12,
            startTs: Date.now(),
            durationSec: i12,
            pausedAtTs: 0,
            pausedMs: 0
        };
        await this.save();
    }
    async pause(): Promise<void> {
        if (this.snapshot.status !== 'running')
            return;
        this.snapshot.status = 'paused';
        this.snapshot.pausedAtTs = Date.now();
        await this.save();
    }
    async resume(): Promise<void> {
        if (this.snapshot.status !== 'paused')
            return;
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
        const d12 = await getPrefs(PrefsNames.APP);
        this.focusMin = Number(d12.getSync(PrefKeys.FOCUS_MIN, 25));
        this.breakMin = Number(d12.getSync(PrefKeys.BREAK_MIN, 5));
        this.allowWater = !!d12.getSync(PrefKeys.FOCUS_ALLOW_WATER, true);
        this.allowStand = !!d12.getSync(PrefKeys.FOCUS_ALLOW_STAND, true);
        this.allowTaskDue = !!d12.getSync(PrefKeys.FOCUS_ALLOW_TASK_DUE, true);
        const e12 = d12.getSync(PrefKeys.FOCUS_ALLOWED_TABS, '[2,3]') as string;
        try {
            const f12 = JSON.parse(e12);
            this.allowedTabs = Array.isArray(f12) ? f12.map(Number) : [2, 3];
        }
        catch {
            this.allowedTabs = [2, 3];
        }
    }
    async saveSettings(): Promise<void> {
        const c12 = await getPrefs(PrefsNames.APP);
        c12.putSync(PrefKeys.FOCUS_MIN, this.focusMin);
        c12.putSync(PrefKeys.BREAK_MIN, this.breakMin);
        c12.putSync(PrefKeys.FOCUS_ALLOW_WATER, this.allowWater);
        c12.putSync(PrefKeys.FOCUS_ALLOW_STAND, this.allowStand);
        c12.putSync(PrefKeys.FOCUS_ALLOW_TASK_DUE, this.allowTaskDue);
        c12.putSync(PrefKeys.FOCUS_ALLOWED_TABS, JSON.stringify(this.allowedTabs));
        await c12.flush();
    }
    async init(): Promise<void> {
        await this.loadSettings();
        await this.timer.load();
    }
    currentStatusText(): string {
        const b12 = this.timer.snapshot;
        if (b12.status === 'idle')
            return '空闲';
        if (b12.status === 'paused')
            return '暂停';
        return b12.phase === 'focus' ? '专注中' : '休息中';
    }
    async startFocus(): Promise<void> {
        await this.timer.start('focus', this.focusMin);
        await NotificationUtil.publishSimple('元气节奏', '开始专注！');
    }
    async pauseOrResume(): Promise<void> {
        if (this.timer.snapshot.status === 'running')
            await this.timer.pause();
        else if (this.timer.snapshot.status === 'paused')
            await this.timer.resume();
    }
    async stop(): Promise<void> {
        await this.timer.stop();
    }
    async checkFinishAndHandle(): Promise<boolean> {
        const z11 = this.timer.snapshot;
        if (z11.status !== 'running')
            return false;
        if (this.timer.remainingSec() > 0)
            return false;
        const a12 = Date.now();
        if (z11.startTs > 0)
            await FocusDao.addSession(z11.phase, z11.startTs, a12);
        if (z11.phase === 'focus') {
            await NotificationUtil.publishSimple('番茄完成', '休息一下！');
            await this.timer.start('break', this.breakMin);
        }
        else {
            await NotificationUtil.publishSimple('休息结束', '继续专注！');
            await this.timer.stop();
        }
        return true;
    }
    async syncWidget(w11: number): Promise<void> {
        const x11 = this.timer.snapshot;
        let y11: any = 'idle';
        if (x11.status === 'paused')
            y11 = 'paused';
        else if (x11.status === 'running')
            y11 = x11.phase;
        await WidgetUtil.setWidgetState(y11, this.timer.remainingSec(), w11);
        await WidgetUtil.updateAllWidgets();
    }
}

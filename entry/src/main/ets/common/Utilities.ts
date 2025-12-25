import notificationManager from '@ohos.notificationManager';
import { common } from '@kit.AbilityKit';
import { preferences } from '@kit.ArkData';
import { formProvider, formBindingData } from '@kit.FormKit';

export type FocusStatus = 'idle' | 'focus' | 'break' | 'paused';

export const PrefsNames = {
  APP: 'yuanqi_prefs',
  WIDGET: 'yuanqi_widget_prefs',
  TIMER: 'yuanqi_timer_prefs'
} as const;

export const PrefKeys = {
  // Timer
  TIMER_SNAPSHOT: 'timer_snapshot',

  // Focus Settings
  FOCUS_MIN: 'focus_min',
  BREAK_MIN: 'break_min',
  FOCUS_ALLOW_WATER: 'focus_allow_water',
  FOCUS_ALLOW_STAND: 'focus_allow_stand',
  FOCUS_ALLOW_TASK_DUE: 'focus_allow_task_due',
  FOCUS_ALLOWED_TABS: 'focus_allowed_tabs',

  // Health Settings (关键修复：补全缺失的 Keys)
  WATER_ENABLED: 'water_enabled',
  WATER_INTERVAL_MIN: 'water_interval_min',
  STAND_ENABLED: 'stand_enabled',
  STAND_INTERVAL_MIN: 'stand_interval_min',

  // Widget
  FORM_IDS: 'form_ids',
  W_STATUS: 'w_status',
  W_REMAIN_SEC: 'w_remain_sec',
  W_TODAY_FOCUS_MIN: 'w_today_focus_min'
} as const;

let gContext: common.UIAbilityContext | undefined;

export function setAppContext(ctx: common.UIAbilityContext) {
  gContext = ctx;
}

export function getAppContext(): common.UIAbilityContext {
  if (!gContext) {
    throw new Error('AppContext not set. Call setAppContext() in the first page.');
  }
  return gContext;
}

export function clamp(n: number, minV: number, maxV: number): number {
  return Math.max(minV, Math.min(maxV, n));
}

export function pad2(n: number): string {
  return n < 10 ? '0' + n : '' + n;
}

export function formatMMSS(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const mm = Math.floor(s / 60);
  const ss = s % 60;
  return `${pad2(mm)}:${pad2(ss)}`;
}

// 关键修复：补全日期函数
export function startOfTodayMs(nowMs: number = Date.now()): number {
  const d = new Date(nowMs);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

// 关键修复：补全日期Key函数
export function dateKeyLocal(ms: number): string {
  const d = new Date(ms);
  const y = d.getFullYear();
  const m = pad2(d.getMonth() + 1);
  const dd = pad2(d.getDate());
  return `${y}-${m}-${dd}`;
}

export async function getPrefs(name: string): Promise<preferences.Preferences> {
  const ctx = getAppContext();
  return await preferences.getPreferences(ctx, { name });
}

export class NotificationUtil {
  static async ensureEnabled(): Promise<boolean> {
    try {
      const enabled = await notificationManager.isNotificationEnabled();
      if (enabled) return true;
      await notificationManager.requestEnableNotification(getAppContext());
      return await notificationManager.isNotificationEnabled();
    } catch (e) {
      return false;
    }
  }

  static async publishSimple(title: string, text: string, id: number = 1001): Promise<void> {
    try {
      if (!(await this.ensureEnabled())) return;

      const req: notificationManager.NotificationRequest = {
        id: id,
        content: {
          notificationContentType: notificationManager.ContentType.NOTIFICATION_CONTENT_BASIC_TEXT,
          normal: { title, text }
        }
      };
      await notificationManager.publish(req);
    } catch (e) {
      console.error('publishSimple error');
    }
  }
}

export class WidgetUtil {
  static async loadFormIds(): Promise<string[]> {
    const p = await getPrefs(PrefsNames.WIDGET);
    const raw = p.getSync(PrefKeys.FORM_IDS, '[]') as string;
    try {
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr.map(String) : [];
    } catch {
      return [];
    }
  }

  static async saveFormIds(ids: string[]): Promise<void> {
    const p = await getPrefs(PrefsNames.WIDGET);
    p.putSync(PrefKeys.FORM_IDS, JSON.stringify(ids));
    await p.flush();
  }

  static async setWidgetState(status: FocusStatus, remainSec: number, todayFocusMin: number): Promise<void> {
    const p = await getPrefs(PrefsNames.WIDGET);
    p.putSync(PrefKeys.W_STATUS, status);
    p.putSync(PrefKeys.W_REMAIN_SEC, Math.max(0, Math.floor(remainSec)));
    p.putSync(PrefKeys.W_TODAY_FOCUS_MIN, Math.max(0, Math.floor(todayFocusMin)));
    await p.flush();
  }

  static async updateAllWidgets(): Promise<void> {
    try {
      const ids = await this.loadFormIds();
      if (ids.length === 0) return;

      const p = await getPrefs(PrefsNames.WIDGET);
      const status = (p.getSync(PrefKeys.W_STATUS, 'idle') as string) as FocusStatus;
      const remainSec = Number(p.getSync(PrefKeys.W_REMAIN_SEC, 0));
      const todayFocusMin = Number(p.getSync(PrefKeys.W_TODAY_FOCUS_MIN, 0));

      const data = formBindingData.createFormBindingData({
        statusText: status,
        remainText: formatMMSS(remainSec),
        todayFocusMin: todayFocusMin
      });

      for (const id of ids) {
        try {
          await formProvider.updateForm(id, data);
        } catch (e) {}
      }
    } catch (e) {}
  }
}
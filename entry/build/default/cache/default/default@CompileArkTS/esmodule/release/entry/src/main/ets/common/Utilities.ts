import notificationManager from "@ohos:notificationManager";
import type common from "@ohos:app.ability.common";
import preferences from "@ohos:data.preferences";
import formProvider from "@ohos:app.form.formProvider";
import formBindingData from "@ohos:app.form.formBindingData";
export type FocusStatus = 'idle' | 'focus' | 'break' | 'paused';
export const PrefsNames = {
    APP: 'yuanqi_prefs',
    WIDGET: 'yuanqi_widget_prefs',
    TIMER: 'yuanqi_timer_prefs'
} as const;
export const PrefKeys = {
    TIMER_SNAPSHOT: 'timer_snapshot',
    FOCUS_MIN: 'focus_min',
    BREAK_MIN: 'break_min',
    FOCUS_ALLOW_WATER: 'focus_allow_water',
    FOCUS_ALLOW_STAND: 'focus_allow_stand',
    FOCUS_ALLOW_TASK_DUE: 'focus_allow_task_due',
    FOCUS_ALLOWED_TABS: 'focus_allowed_tabs',
    WATER_ENABLED: 'water_enabled',
    WATER_INTERVAL_MIN: 'water_interval_min',
    STAND_ENABLED: 'stand_enabled',
    STAND_INTERVAL_MIN: 'stand_interval_min',
    FORM_IDS: 'form_ids',
    W_STATUS: 'w_status',
    W_REMAIN_SEC: 'w_remain_sec',
    W_TODAY_FOCUS_MIN: 'w_today_focus_min'
} as const;
let gContext: common.UIAbilityContext | undefined;
export function setAppContext(p3: common.UIAbilityContext) {
    gContext = p3;
}
export function getAppContext(): common.UIAbilityContext {
    if (!gContext) {
        throw new Error('AppContext not set. Call setAppContext() in the first page.');
    }
    return gContext;
}
export function clamp(m3: number, n3: number, o3: number): number {
    return Math.max(n3, Math.min(o3, m3));
}
export function pad2(l3: number): string {
    return l3 < 10 ? '0' + l3 : '' + l3;
}
export function formatMMSS(h3: number): string {
    const i3 = Math.max(0, Math.floor(h3));
    const j3 = Math.floor(i3 / 60);
    const k3 = i3 % 60;
    return `${pad2(j3)}:${pad2(k3)}`;
}
export function startOfTodayMs(f3: number = Date.now()): number {
    const g3 = new Date(f3);
    g3.setHours(0, 0, 0, 0);
    return g3.getTime();
}
export function dateKeyLocal(a3: number): string {
    const b3 = new Date(a3);
    const c3 = b3.getFullYear();
    const d3 = pad2(b3.getMonth() + 1);
    const e3 = pad2(b3.getDate());
    return `${c3}-${d3}-${e3}`;
}
export async function getPrefs(y2: string): Promise<preferences.Preferences> {
    const z2 = getAppContext();
    return await preferences.getPreferences(z2, { name: y2 });
}
export class NotificationUtil {
    static async ensureEnabled(): Promise<boolean> {
        try {
            const x2 = await notificationManager.isNotificationEnabled();
            if (x2)
                return true;
            await notificationManager.requestEnableNotification(getAppContext());
            return await notificationManager.isNotificationEnabled();
        }
        catch (w2) {
            return false;
        }
    }
    static async publishSimple(r2: string, s2: string, t2: number = 1001): Promise<void> {
        try {
            if (!(await this.ensureEnabled()))
                return;
            const v2: notificationManager.NotificationRequest = {
                id: t2,
                content: {
                    notificationContentType: notificationManager.ContentType.NOTIFICATION_CONTENT_BASIC_TEXT,
                    normal: { title: r2, text: s2 }
                }
            };
            await notificationManager.publish(v2);
        }
        catch (u2) {
            console.error('publishSimple error');
        }
    }
}
export class WidgetUtil {
    static async loadFormIds(): Promise<string[]> {
        const o2 = await getPrefs(PrefsNames.WIDGET);
        const p2 = o2.getSync(PrefKeys.FORM_IDS, '[]') as string;
        try {
            const q2 = JSON.parse(p2);
            return Array.isArray(q2) ? q2.map(String) : [];
        }
        catch {
            return [];
        }
    }
    static async saveFormIds(m2: string[]): Promise<void> {
        const n2 = await getPrefs(PrefsNames.WIDGET);
        n2.putSync(PrefKeys.FORM_IDS, JSON.stringify(m2));
        await n2.flush();
    }
    static async setWidgetState(i2: FocusStatus, j2: number, k2: number): Promise<void> {
        const l2 = await getPrefs(PrefsNames.WIDGET);
        l2.putSync(PrefKeys.W_STATUS, i2);
        l2.putSync(PrefKeys.W_REMAIN_SEC, Math.max(0, Math.floor(j2)));
        l2.putSync(PrefKeys.W_TODAY_FOCUS_MIN, Math.max(0, Math.floor(k2)));
        await l2.flush();
    }
    static async updateAllWidgets(): Promise<void> {
        try {
            const a2 = await this.loadFormIds();
            if (a2.length === 0)
                return;
            const b2 = await getPrefs(PrefsNames.WIDGET);
            const c2 = (b2.getSync(PrefKeys.W_STATUS, 'idle') as string) as FocusStatus;
            const d2 = Number(b2.getSync(PrefKeys.W_REMAIN_SEC, 0));
            const e2 = Number(b2.getSync(PrefKeys.W_TODAY_FOCUS_MIN, 0));
            const f2 = formBindingData.createFormBindingData({
                statusText: c2,
                remainText: formatMMSS(d2),
                todayFocusMin: e2
            });
            for (const g2 of a2) {
                try {
                    await formProvider.updateForm(g2, f2);
                }
                catch (h2) { }
            }
        }
        catch (z1) { }
    }
}

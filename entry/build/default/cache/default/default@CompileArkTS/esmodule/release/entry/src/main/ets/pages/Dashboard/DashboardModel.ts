import { FocusDao } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/pages/Common/FocusDao";
import { HealthDao } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/pages/Common/HealthDao";
import { SleepDao } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/pages/Common/SleepDao";
export interface TodayStats {
    focusMin: number;
    pomodoros: number;
    water: number;
    stand: number;
    sleepDone: boolean;
}
export class DashboardModel {
    static async loadTodayStats(): Promise<TodayStats> {
        const [i10, j10, k10, l10] = await Promise.all([
            FocusDao.todayFocusMinutes(),
            FocusDao.todayPomodoros(),
            HealthDao.todayCount('water'),
            HealthDao.todayCount('stand')
        ]);
        const m10 = await SleepDao.getByDate(new Date().toISOString().slice(0, 10));
        return {
            focusMin: i10,
            pomodoros: j10,
            water: k10,
            stand: l10,
            sleepDone: !!m10
        };
    }
    static async loadCharts(): Promise<{
        focus7: {
            labels: string[];
            values: number[];
        };
        water7: {
            labels: string[];
            values: number[];
        };
        stand7: {
            labels: string[];
            values: number[];
        };
    }> {
        const [f10, g10, h10] = await Promise.all([
            FocusDao.focusMinutesLast7Days(),
            HealthDao.countsLast7Days('water'),
            HealthDao.countsLast7Days('stand')
        ]);
        return { focus7: f10, water7: g10, stand7: h10 };
    }
}

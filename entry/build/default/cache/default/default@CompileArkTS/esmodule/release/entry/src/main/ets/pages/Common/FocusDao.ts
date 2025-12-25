import { DbManager, queryNumber, queryRows } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/pages/Common/Database";
import { dateKeyLocal } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/common/Utilities";
export class FocusDao {
    static async addSession(d5: 'focus' | 'break', e5: number, f5: number): Promise<void> {
        const g5 = Math.max(0, Math.floor((f5 - e5) / 1000));
        await DbManager.get().executeSql(`INSERT INTO focus_sessions(phase, start_ts, end_ts, duration_sec, completed) VALUES(?, ?, ?, ?, 1)`, [d5, e5, f5, g5]);
    }
    static async todayFocusMinutes(): Promise<number> {
        const c5 = await queryNumber(`SELECT COALESCE(SUM(duration_sec), 0)
       FROM focus_sessions
       WHERE phase='focus' AND date(start_ts/1000,'unixepoch','localtime') = date('now','localtime')`);
        return Math.floor(c5 / 60);
    }
    static async todayPomodoros(): Promise<number> {
        return await queryNumber(`SELECT COUNT(*)
       FROM focus_sessions
       WHERE phase='focus' AND date(start_ts/1000,'unixepoch','localtime') = date('now','localtime')`);
    }
    static async focusMinutesLast7Days(): Promise<{
        labels: string[];
        values: number[];
    }> {
        const t4 = Date.now();
        const u4: string[] = [];
        const v4: number[] = [];
        const w4 = await queryRows(`SELECT date(start_ts/1000,'unixepoch','localtime') as d, COALESCE(SUM(duration_sec),0) as sec
       FROM focus_sessions
       WHERE phase='focus'
       GROUP BY d`);
        const x4 = new Map<string, number>();
        w4.forEach(b5 => x4.set(String(b5.d), Math.floor(Number(b5.sec) / 60)));
        for (let y4 = 6; y4 >= 0; y4--) {
            const z4 = t4 - y4 * 24 * 3600 * 1000;
            const a5 = dateKeyLocal(z4);
            u4.push(a5.slice(5));
            v4.push(x4.get(a5) ?? 0);
        }
        return { labels: u4, values: v4 };
    }
}

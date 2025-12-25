import { DbManager, queryNumber, queryRows } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/pages/Common/Database";
import { dateKeyLocal } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/common/Utilities";
export type HealthEventType = 'water' | 'stand';
export class HealthDao {
    static async addEvent(s5: HealthEventType, t5: number = Date.now()): Promise<void> {
        await DbManager.get().executeSql(`INSERT INTO health_events(type, ts) VALUES(?, ?)`, [s5, t5]);
    }
    static async todayCount(r5: HealthEventType): Promise<number> {
        return await queryNumber(`SELECT COUNT(*)
       FROM health_events
       WHERE type=? AND date(ts/1000,'unixepoch','localtime') = date('now','localtime')`, [r5]);
    }
    static async countsLast7Days(h5: HealthEventType): Promise<{
        labels: string[];
        values: number[];
    }> {
        const i5 = Date.now();
        const j5: string[] = [];
        const k5: number[] = [];
        const l5 = await queryRows(`SELECT date(ts/1000,'unixepoch','localtime') as d, COUNT(*) as c
       FROM health_events
       WHERE type=?
       GROUP BY d`, [h5]);
        const m5 = new Map<string, number>();
        l5.forEach(q5 => m5.set(String(q5.d), Number(q5.c)));
        for (let n5 = 6; n5 >= 0; n5--) {
            const o5 = i5 - n5 * 24 * 3600 * 1000;
            const p5 = dateKeyLocal(o5);
            j5.push(p5.slice(5));
            k5.push(m5.get(p5) ?? 0);
        }
        return { labels: j5, values: k5 };
    }
}

import { DbManager, queryRows } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/pages/Common/Database";
import { dateKeyLocal } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/common/Utilities";
export interface SleepRecord {
    date: string;
    sleepTs: number;
    wakeTs: number;
    quality: number;
}
export class SleepDao {
    static async upsert(l6: SleepRecord): Promise<void> {
        await DbManager.get().executeSql(`INSERT OR REPLACE INTO sleep_records(date, sleep_ts, wake_ts, quality) VALUES(?, ?, ?, ?)`, [l6.date, l6.sleepTs, l6.wakeTs, l6.quality]);
    }
    static async getByDate(i6: string): Promise<SleepRecord | null> {
        const j6 = await queryRows(`SELECT date, sleep_ts as sleepTs, wake_ts as wakeTs, quality
       FROM sleep_records WHERE date=?`, [i6]);
        if (j6.length === 0)
            return null;
        const k6 = j6[0];
        return {
            date: String(k6.date),
            sleepTs: Number(k6.sleepTs),
            wakeTs: Number(k6.wakeTs),
            quality: Number(k6.quality)
        };
    }
    static async last7Days(): Promise<{
        labels: string[];
        quality: number[];
    }> {
        const z5 = Date.now();
        const a6: string[] = [];
        const b6: number[] = [];
        const c6 = await queryRows(`SELECT date, quality FROM sleep_records`);
        const d6 = new Map<string, number>();
        c6.forEach(h6 => d6.set(String(h6.date), Number(h6.quality)));
        for (let e6 = 6; e6 >= 0; e6--) {
            const f6 = z5 - e6 * 24 * 3600 * 1000;
            const g6 = dateKeyLocal(f6);
            a6.push(g6.slice(5));
            b6.push(d6.get(g6) ?? 0);
        }
        return { labels: a6, quality: b6 };
    }
    static async streakDays(): Promise<number> {
        let u5 = 0;
        const v5 = Date.now();
        for (let w5 = 0; w5 < 365; w5++) {
            const x5 = dateKeyLocal(v5 - w5 * 24 * 3600 * 1000);
            const y5 = await this.getByDate(x5);
            if (!y5)
                break;
            u5++;
        }
        return u5;
    }
}

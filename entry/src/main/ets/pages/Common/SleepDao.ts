import { DbManager, queryRows } from './Database';
import { dateKeyLocal } from '../../common/Utilities';

export interface SleepRecord {
  date: string;      // YYYY-MM-DD
  sleepTs: number;
  wakeTs: number;
  quality: number;   // 1-5
}

export class SleepDao {
  static async upsert(rec: SleepRecord): Promise<void> {
    await DbManager.get().executeSql(
      `INSERT OR REPLACE INTO sleep_records(date, sleep_ts, wake_ts, quality) VALUES(?, ?, ?, ?)`,
      [rec.date, rec.sleepTs, rec.wakeTs, rec.quality]
    );
  }

  static async getByDate(date: string): Promise<SleepRecord | null> {
    const rows = await queryRows(
      `SELECT date, sleep_ts as sleepTs, wake_ts as wakeTs, quality
       FROM sleep_records WHERE date=?`,
      [date]
    );
    if (rows.length === 0) return null;
    const r = rows[0];
    return {
      date: String(r.date),
      sleepTs: Number(r.sleepTs),
      wakeTs: Number(r.wakeTs),
      quality: Number(r.quality)
    };
  }

  static async last7Days(): Promise<{ labels: string[], quality: number[] }> {
    const now = Date.now();
    const labels: string[] = [];
    const values: number[] = [];

    const rows = await queryRows(
      `SELECT date, quality FROM sleep_records`
    );
    const map = new Map<string, number>();
    rows.forEach(r => map.set(String(r.date), Number(r.quality)));

    for (let i = 6; i >= 0; i--) {
      const ms = now - i * 24 * 3600 * 1000;
      const key = dateKeyLocal(ms);
      labels.push(key.slice(5));
      values.push(map.get(key) ?? 0);
    }
    return { labels, quality: values };
  }

  static async streakDays(): Promise<number> {
    // 从今天往前数，直到断档
    let streak = 0;
    const now = Date.now();
    for (let i = 0; i < 365; i++) {
      const key = dateKeyLocal(now - i * 24 * 3600 * 1000);
      const r = await this.getByDate(key);
      if (!r) break;
      streak++;
    }
    return streak;
  }
}

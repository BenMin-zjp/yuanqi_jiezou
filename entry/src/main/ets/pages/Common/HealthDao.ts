import { DbManager, queryNumber, queryRows } from './Database';
import { dateKeyLocal } from '../../common/Utilities';

export type HealthEventType = 'water' | 'stand';

export class HealthDao {
  static async addEvent(type: HealthEventType, ts: number = Date.now()): Promise<void> {
    await DbManager.get().executeSql(`INSERT INTO health_events(type, ts) VALUES(?, ?)`, [type, ts]);
  }

  static async todayCount(type: HealthEventType): Promise<number> {
    return await queryNumber(
      `SELECT COUNT(*)
       FROM health_events
       WHERE type=? AND date(ts/1000,'unixepoch','localtime') = date('now','localtime')`,
      [type]
    );
  }

  static async countsLast7Days(type: HealthEventType): Promise<{ labels: string[], values: number[] }> {
    const now = Date.now();
    const labels: string[] = [];
    const values: number[] = [];

    const rows = await queryRows(
      `SELECT date(ts/1000,'unixepoch','localtime') as d, COUNT(*) as c
       FROM health_events
       WHERE type=?
       GROUP BY d`,
      [type]
    );
    const map = new Map<string, number>();
    rows.forEach(r => map.set(String(r.d), Number(r.c)));

    for (let i = 6; i >= 0; i--) {
      const ms = now - i * 24 * 3600 * 1000;
      const key = dateKeyLocal(ms);
      labels.push(key.slice(5));
      values.push(map.get(key) ?? 0);
    }
    return { labels, values };
  }
}

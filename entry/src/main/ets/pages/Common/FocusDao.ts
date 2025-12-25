import { DbManager, queryNumber, queryRows } from './Database';
import { dateKeyLocal } from '../../common/Utilities';

export class FocusDao {
  static async addSession(phase: 'focus' | 'break', startTs: number, endTs: number): Promise<void> {
    const durationSec = Math.max(0, Math.floor((endTs - startTs) / 1000));
    await DbManager.get().executeSql(
      `INSERT INTO focus_sessions(phase, start_ts, end_ts, duration_sec, completed) VALUES(?, ?, ?, ?, 1)`,
      [phase, startTs, endTs, durationSec]
    );
  }

  static async todayFocusMinutes(): Promise<number> {
    const sec = await queryNumber(
      `SELECT COALESCE(SUM(duration_sec), 0)
       FROM focus_sessions
       WHERE phase='focus' AND date(start_ts/1000,'unixepoch','localtime') = date('now','localtime')`
    );
    return Math.floor(sec / 60);
  }

  static async todayPomodoros(): Promise<number> {
    return await queryNumber(
      `SELECT COUNT(*)
       FROM focus_sessions
       WHERE phase='focus' AND date(start_ts/1000,'unixepoch','localtime') = date('now','localtime')`
    );
  }

  static async focusMinutesLast7Days(): Promise<{ labels: string[], values: number[] }> {
    // 返回最近 7 天（含今天）：用本地 dateKey 做 labels
    const now = Date.now();
    const days: string[] = [];
    const values: number[] = [];

    // 先拉取 DB 聚合
    const rows = await queryRows(
      `SELECT date(start_ts/1000,'unixepoch','localtime') as d, COALESCE(SUM(duration_sec),0) as sec
       FROM focus_sessions
       WHERE phase='focus'
       GROUP BY d`
    );
    const map = new Map<string, number>();
    rows.forEach(r => map.set(String(r.d), Math.floor(Number(r.sec) / 60)));

    for (let i = 6; i >= 0; i--) {
      const ms = now - i * 24 * 3600 * 1000;
      const key = dateKeyLocal(ms);
      days.push(key.slice(5)); // MM-DD
      values.push(map.get(key) ?? 0);
    }
    return { labels: days, values };
  }
}

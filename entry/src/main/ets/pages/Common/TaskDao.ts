import { DbManager, queryRows } from './Database';

export interface Task {
  id: number;
  title: string;
  note: string;
  priority: number;       // 1高 2中 3低
  estPomodoros: number;
  dueTs: number;          // 0 表示无
  done: number;           // 0/1
  createdTs: number;
  doneTs: number;
}

export class TaskDao {
  static async addTask(t: Omit<Task, 'id'>): Promise<void> {
    const s = DbManager.get();
    await s.executeSql(
      `INSERT INTO tasks(title, note, priority, est_pomodoros, due_ts, done, created_ts, done_ts)
       VALUES(?, ?, ?, ?, ?, ?, ?, ?)`,
      [t.title, t.note ?? '', t.priority, t.estPomodoros ?? 0, t.dueTs ?? 0, t.done ?? 0, t.createdTs, t.doneTs ?? 0]
    );
  }

  static async setDone(id: number, done: boolean): Promise<void> {
    const s = DbManager.get();
    const doneInt = done ? 1 : 0;
    const doneTs = done ? Date.now() : 0;
    await s.executeSql(`UPDATE tasks SET done=?, done_ts=? WHERE id=?`, [doneInt, doneTs, id]);
  }

  static async remove(id: number): Promise<void> {
    await DbManager.get().executeSql(`DELETE FROM tasks WHERE id=?`, [id]);
  }

  static async listAll(): Promise<Task[]> {
    const rows = await queryRows(
      `SELECT id, title, note, priority, est_pomodoros as estPomodoros, due_ts as dueTs, done, created_ts as createdTs, done_ts as doneTs
       FROM tasks ORDER BY done ASC, priority ASC, due_ts DESC, created_ts DESC`
    );
    return rows.map(r => ({
      id: Number(r.id),
      title: String(r.title ?? ''),
      note: String(r.note ?? ''),
      priority: Number(r.priority ?? 2),
      estPomodoros: Number(r.estPomodoros ?? 0),
      dueTs: Number(r.dueTs ?? 0),
      done: Number(r.done ?? 0),
      createdTs: Number(r.createdTs ?? 0),
      doneTs: Number(r.doneTs ?? 0)
    }));
  }

  static async listToday(): Promise<Task[]> {
    // due_ts 在今天（本地时区）
    const rows = await queryRows(
      `SELECT id, title, note, priority, est_pomodoros as estPomodoros, due_ts as dueTs, done, created_ts as createdTs, done_ts as doneTs
       FROM tasks
       WHERE due_ts > 0 AND date(due_ts/1000,'unixepoch','localtime') = date('now','localtime')
       ORDER BY done ASC, priority ASC, due_ts ASC`
    );
    return rows.map(r => ({
      id: Number(r.id),
      title: String(r.title ?? ''),
      note: String(r.note ?? ''),
      priority: Number(r.priority ?? 2),
      estPomodoros: Number(r.estPomodoros ?? 0),
      dueTs: Number(r.dueTs ?? 0),
      done: Number(r.done ?? 0),
      createdTs: Number(r.createdTs ?? 0),
      doneTs: Number(r.doneTs ?? 0)
    }));
  }

  static async listDone(): Promise<Task[]> {
    const rows = await queryRows(
      `SELECT id, title, note, priority, est_pomodoros as estPomodoros, due_ts as dueTs, done, created_ts as createdTs, done_ts as doneTs
       FROM tasks WHERE done = 1 ORDER BY done_ts DESC`
    );
    return rows.map(r => ({
      id: Number(r.id),
      title: String(r.title ?? ''),
      note: String(r.note ?? ''),
      priority: Number(r.priority ?? 2),
      estPomodoros: Number(r.estPomodoros ?? 0),
      dueTs: Number(r.dueTs ?? 0),
      done: Number(r.done ?? 0),
      createdTs: Number(r.createdTs ?? 0),
      doneTs: Number(r.doneTs ?? 0)
    }));
  }
}

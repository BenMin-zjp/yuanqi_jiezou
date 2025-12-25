import { DbManager, queryRows } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/pages/Common/Database";
export interface Task {
    id: number;
    title: string;
    note: string;
    priority: number;
    estPomodoros: number;
    dueTs: number;
    done: number;
    createdTs: number;
    doneTs: number;
}
export class TaskDao {
    static async addTask(y6: Omit<Task, 'id'>): Promise<void> {
        const z6 = DbManager.get();
        await z6.executeSql(`INSERT INTO tasks(title, note, priority, est_pomodoros, due_ts, done, created_ts, done_ts)
       VALUES(?, ?, ?, ?, ?, ?, ?, ?)`, [y6.title, y6.note ?? '', y6.priority, y6.estPomodoros ?? 0, y6.dueTs ?? 0, y6.done ?? 0, y6.createdTs, y6.doneTs ?? 0]);
    }
    static async setDone(t6: number, u6: boolean): Promise<void> {
        const v6 = DbManager.get();
        const w6 = u6 ? 1 : 0;
        const x6 = u6 ? Date.now() : 0;
        await v6.executeSql(`UPDATE tasks SET done=?, done_ts=? WHERE id=?`, [w6, x6, t6]);
    }
    static async remove(s6: number): Promise<void> {
        await DbManager.get().executeSql(`DELETE FROM tasks WHERE id=?`, [s6]);
    }
    static async listAll(): Promise<Task[]> {
        const q6 = await queryRows(`SELECT id, title, note, priority, est_pomodoros as estPomodoros, due_ts as dueTs, done, created_ts as createdTs, done_ts as doneTs
       FROM tasks ORDER BY done ASC, priority ASC, due_ts DESC, created_ts DESC`);
        return q6.map(r6 => ({
            id: Number(r6.id),
            title: String(r6.title ?? ''),
            note: String(r6.note ?? ''),
            priority: Number(r6.priority ?? 2),
            estPomodoros: Number(r6.estPomodoros ?? 0),
            dueTs: Number(r6.dueTs ?? 0),
            done: Number(r6.done ?? 0),
            createdTs: Number(r6.createdTs ?? 0),
            doneTs: Number(r6.doneTs ?? 0)
        }));
    }
    static async listToday(): Promise<Task[]> {
        const o6 = await queryRows(`SELECT id, title, note, priority, est_pomodoros as estPomodoros, due_ts as dueTs, done, created_ts as createdTs, done_ts as doneTs
       FROM tasks
       WHERE due_ts > 0 AND date(due_ts/1000,'unixepoch','localtime') = date('now','localtime')
       ORDER BY done ASC, priority ASC, due_ts ASC`);
        return o6.map(p6 => ({
            id: Number(p6.id),
            title: String(p6.title ?? ''),
            note: String(p6.note ?? ''),
            priority: Number(p6.priority ?? 2),
            estPomodoros: Number(p6.estPomodoros ?? 0),
            dueTs: Number(p6.dueTs ?? 0),
            done: Number(p6.done ?? 0),
            createdTs: Number(p6.createdTs ?? 0),
            doneTs: Number(p6.doneTs ?? 0)
        }));
    }
    static async listDone(): Promise<Task[]> {
        const m6 = await queryRows(`SELECT id, title, note, priority, est_pomodoros as estPomodoros, due_ts as dueTs, done, created_ts as createdTs, done_ts as doneTs
       FROM tasks WHERE done = 1 ORDER BY done_ts DESC`);
        return m6.map(n6 => ({
            id: Number(n6.id),
            title: String(n6.title ?? ''),
            note: String(n6.note ?? ''),
            priority: Number(n6.priority ?? 2),
            estPomodoros: Number(n6.estPomodoros ?? 0),
            dueTs: Number(n6.dueTs ?? 0),
            done: Number(n6.done ?? 0),
            createdTs: Number(n6.createdTs ?? 0),
            doneTs: Number(n6.doneTs ?? 0)
        }));
    }
}

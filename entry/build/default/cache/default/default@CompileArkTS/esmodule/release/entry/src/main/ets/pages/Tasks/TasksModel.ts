import { TaskDao } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/pages/Common/TaskDao";
import type { Task } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/pages/Common/TaskDao";
export type TaskFilter = 'today' | 'all' | 'done';
export class TasksModel {
    filter: TaskFilter = 'today';
    async list(): Promise<Task[]> {
        if (this.filter === 'today')
            return await TaskDao.listToday();
        if (this.filter === 'done')
            return await TaskDao.listDone();
        return await TaskDao.listAll();
    }
    async add(t17: string, u17: string, v17: number, w17: number, x17: number): Promise<void> {
        const y17 = Date.now();
        await TaskDao.addTask({
            title: t17,
            note: u17,
            priority: v17,
            estPomodoros: w17,
            dueTs: x17,
            done: 0,
            createdTs: y17,
            doneTs: 0
        });
    }
    async toggleDone(r17: number, s17: boolean): Promise<void> {
        await TaskDao.setDone(r17, s17);
    }
    async remove(q17: number): Promise<void> {
        await TaskDao.remove(q17);
    }
}

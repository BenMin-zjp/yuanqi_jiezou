import { Task, TaskDao } from '../Common/TaskDao';

export type TaskFilter = 'today' | 'all' | 'done';

export class TasksModel {
  filter: TaskFilter = 'today';

  async list(): Promise<Task[]> {
    if (this.filter === 'today') return await TaskDao.listToday();
    if (this.filter === 'done') return await TaskDao.listDone();
    return await TaskDao.listAll();
  }

  async add(title: string, note: string, priority: number, estPomodoros: number, dueTs: number): Promise<void> {
    const now = Date.now();
    await TaskDao.addTask({
      title,
      note,
      priority,
      estPomodoros,
      dueTs,
      done: 0,
      createdTs: now,
      doneTs: 0
    });
  }

  async toggleDone(id: number, done: boolean): Promise<void> {
    await TaskDao.setDone(id, done);
  }

  async remove(id: number): Promise<void> {
    await TaskDao.remove(id);
  }
}

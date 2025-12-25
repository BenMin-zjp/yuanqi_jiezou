import { FocusDao } from '../Common/FocusDao';
import { HealthDao } from '../Common/HealthDao';
import { SleepDao } from '../Common/SleepDao';

export interface TodayStats {
  focusMin: number;
  pomodoros: number;
  water: number;
  stand: number;
  sleepDone: boolean;
}

export class DashboardModel {
  static async loadTodayStats(): Promise<TodayStats> {
    const [focusMin, pomodoros, water, stand] = await Promise.all([
      FocusDao.todayFocusMinutes(),
      FocusDao.todayPomodoros(),
      HealthDao.todayCount('water'),
      HealthDao.todayCount('stand')
    ]);
    const sleep = await SleepDao.getByDate(new Date().toISOString().slice(0,10));
    return {
      focusMin,
      pomodoros,
      water,
      stand,
      sleepDone: !!sleep
    };
  }

  static async loadCharts(): Promise<{
    focus7: { labels: string[], values: number[] },
    water7: { labels: string[], values: number[] },
    stand7: { labels: string[], values: number[] }
  }> {
    const [focus7, water7, stand7] = await Promise.all([
      FocusDao.focusMinutesLast7Days(),
      HealthDao.countsLast7Days('water'),
      HealthDao.countsLast7Days('stand')
    ]);
    return { focus7, water7, stand7 };
  }
}

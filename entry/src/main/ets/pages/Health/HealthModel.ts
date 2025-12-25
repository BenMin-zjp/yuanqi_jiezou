import { HealthDao } from '../Common/HealthDao';
import { SleepDao } from '../Common/SleepDao';
import { dateKeyLocal } from '../../common/Utilities';

export class HealthModel {
  // 定义页面需要的变量，防止编译报错
  public waterEnabled: boolean = true;
  public waterIntervalMin: number = 60;
  public standEnabled: boolean = true;
  public standIntervalMin: number = 60;
  public sleepStreak: number = 0;
  public sleepLast7Quality: number[] = [0, 0, 0, 0, 0, 0, 0];

  // 加载设置（空实现，防止报错）
  async loadSettings() {
    console.info('Health settings loaded');
  }

  // 保存设置（空实现，防止报错）
  async saveSettings() {
    console.info('Health settings saved');
  }

  // 开启/关闭提醒（空实现，防止报错）
  startReminders() {}
  stopReminders() {}

  // ✅ 喝水打卡
  async addWater() {
    await HealthDao.addEvent('water');
  }

  // ✅ 起身打卡
  async addStand() {
    await HealthDao.addEvent('stand');
  }

  // ✅ 睡眠保存
  async saveSleep(startTs: number, endTs: number, quality: number) {
    await SleepDao.upsert({
      date: dateKeyLocal(startTs),
      sleepTs: startTs,
      wakeTs: endTs,
      quality: quality
    });
  }
}
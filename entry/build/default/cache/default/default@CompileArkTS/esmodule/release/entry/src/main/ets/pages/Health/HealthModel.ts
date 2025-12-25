import { HealthDao } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/pages/Common/HealthDao";
import { SleepDao } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/pages/Common/SleepDao";
import { dateKeyLocal } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/common/Utilities";
export class HealthModel {
    public waterEnabled: boolean = true;
    public waterIntervalMin: number = 60;
    public standEnabled: boolean = true;
    public standIntervalMin: number = 60;
    public sleepStreak: number = 0;
    public sleepLast7Quality: number[] = [0, 0, 0, 0, 0, 0, 0];
    async loadSettings() {
        console.info('Health settings loaded');
    }
    async saveSettings() {
        console.info('Health settings saved');
    }
    startReminders() { }
    stopReminders() { }
    async addWater() {
        await HealthDao.addEvent('water');
    }
    async addStand() {
        await HealthDao.addEvent('stand');
    }
    async saveSleep(c15: number, d15: number, e15: number) {
        await SleepDao.upsert({
            date: dateKeyLocal(c15),
            sleepTs: c15,
            wakeTs: d15,
            quality: e15
        });
    }
}

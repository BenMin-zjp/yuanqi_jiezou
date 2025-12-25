import UIAbility from '@ohos.app.ability.UIAbility';
import window from '@ohos.window';
import type { Want } from '@kit.AbilityKit';

/**
 * Stage 模型入口 UIAbility
 * - 负责加载主页面 pages/Dashboard/Dashboard
 * - 接收来自桌面卡片的参数（比如 targetTab=1 打开专注页）
 */
export default class EntryAbility extends UIAbility {
  private storage: LocalStorage = new LocalStorage();

  onCreate(want: Want): void {
    // 把“目标 Tab”塞进 AppStorage，页面层用 @StorageLink 读取。
    const targetTab = Number(want?.parameters?.targetTab ?? 0);
    this.storage.setOrCreate('targetTab', isNaN(targetTab) ? 0 : targetTab);
  }

  onNewWant(want: Want): void {
    // 热启动再次被拉起：更新 targetTab
    const targetTab = Number(want?.parameters?.targetTab ?? 0);
    this.storage.setOrCreate('targetTab', isNaN(targetTab) ? 0 : targetTab);
  }

  onWindowStageCreate(windowStage: window.WindowStage): void {
    // 把 storage 传给页面（这样页面可直接 @StorageLink('targetTab')）
    windowStage.loadContent('pages/Dashboard/Dashboard', this.storage, (err) => {
      if (err) {
        console.error('loadContent failed: ' + JSON.stringify(err));
      }
    });
  }
}

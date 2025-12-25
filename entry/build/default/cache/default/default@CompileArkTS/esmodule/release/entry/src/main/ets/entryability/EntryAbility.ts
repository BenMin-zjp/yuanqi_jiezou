import UIAbility from "@ohos:app.ability.UIAbility";
import type window from "@ohos:window";
import type Want from "@ohos:app.ability.Want";
export default class EntryAbility extends UIAbility {
    private storage: LocalStorage = new LocalStorage();
    onCreate(u3: Want): void {
        const v3 = Number(u3?.parameters?.targetTab ?? 0);
        this.storage.setOrCreate('targetTab', isNaN(v3) ? 0 : v3);
    }
    onNewWant(s3: Want): void {
        const t3 = Number(s3?.parameters?.targetTab ?? 0);
        this.storage.setOrCreate('targetTab', isNaN(t3) ? 0 : t3);
    }
    onWindowStageCreate(q3: window.WindowStage): void {
        q3.loadContent('pages/Dashboard/Dashboard', this.storage, (r3) => {
            if (r3) {
                console.error('loadContent failed: ' + JSON.stringify(r3));
            }
        });
    }
}

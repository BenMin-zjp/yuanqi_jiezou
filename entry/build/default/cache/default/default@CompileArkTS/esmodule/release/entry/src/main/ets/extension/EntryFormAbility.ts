import formBindingData from "@ohos:app.form.formBindingData";
import FormExtensionAbility from "@ohos:app.form.FormExtensionAbility";
import formProvider from "@ohos:app.form.formProvider";
import type Want from "@ohos:app.ability.Want";
import { getPrefs, PrefKeys, PrefsNames, formatMMSS } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/common/Utilities";
export default class EntryFormAbility extends FormExtensionAbility {
    onAddForm(d4: Want): formBindingData.FormBindingData {
        return formBindingData.createFormBindingData({
            statusText: 'idle',
            remainText: '25:00',
            todayFocusMin: 0
        });
    }
    async onUpdateForm(w3: string): Promise<void> {
        try {
            const y3 = await getPrefs(PrefsNames.WIDGET);
            const z3 = y3.getSync(PrefKeys.W_STATUS, 'idle') as string;
            const a4 = Number(y3.getSync(PrefKeys.W_REMAIN_SEC, 0));
            const b4 = Number(y3.getSync(PrefKeys.W_TODAY_FOCUS_MIN, 0));
            const c4 = formBindingData.createFormBindingData({
                statusText: z3,
                remainText: formatMMSS(a4),
                todayFocusMin: b4
            });
            await formProvider.updateForm(w3, c4);
        }
        catch (x3) { }
    }
}

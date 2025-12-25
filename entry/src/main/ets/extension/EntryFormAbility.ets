import { formBindingData, FormExtensionAbility, formProvider } from '@kit.FormKit';
import type { Want } from '@kit.AbilityKit';
import { getPrefs, PrefKeys, PrefsNames, formatMMSS } from '../common/Utilities';

export default class EntryFormAbility extends FormExtensionAbility {
  // 必须同步返回
  onAddForm(want: Want): formBindingData.FormBindingData {
    return formBindingData.createFormBindingData({
      statusText: 'idle',
      remainText: '25:00',
      todayFocusMin: 0
    });
  }

  // 后台异步更新
  async onUpdateForm(formId: string): Promise<void> {
    try {
      const p = await getPrefs(PrefsNames.WIDGET);
      // 使用 getSync
      const status = p.getSync(PrefKeys.W_STATUS, 'idle') as string;
      const remain = Number(p.getSync(PrefKeys.W_REMAIN_SEC, 0));
      const today = Number(p.getSync(PrefKeys.W_TODAY_FOCUS_MIN, 0));

      const data = formBindingData.createFormBindingData({
        statusText: status,
        remainText: formatMMSS(remain),
        todayFocusMin: today
      });
      await formProvider.updateForm(formId, data);
    } catch (e) {}
  }
}
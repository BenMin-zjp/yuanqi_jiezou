// 声明存储数据接口或类型
let storageParams: Record<string, Object> = {
  'statusText': 'idle',
  'remainText': '25:00',
  'todayFocusMin': 0
};
let store = new LocalStorage(storageParams);

@Entry(store)
@Component
export struct WidgetCard {
  @LocalStorageProp('statusText') statusText: string = 'idle';
  @LocalStorageProp('remainText') remainText: string = '25:00';
  @LocalStorageProp('todayFocusMin') todayFocusMin: number = 0;

  private statusPretty(): string {
    if (this.statusText === 'focus') return '专注中';
    if (this.statusText === 'break') return '休息中';
    if (this.statusText === 'paused') return '暂停';
    return '空闲';
  }

  build() {
    Column({ space: 8 }) {
      Text('元气节奏').fontSize(18).fontWeight(FontWeight.Bold)
      Text(`状态：${this.statusPretty()}`).fontSize(14)
      Text(`剩余：${this.remainText}`).fontSize(22).fontWeight(FontWeight.Bold)
      Text(`今日专注：${this.todayFocusMin} 分钟`).fontSize(12).fontColor('#666')
    }
    .padding(14)
    .borderRadius(16)
    .backgroundColor('#FFFFFF')
    .shadow({ radius: 12, color: '#22000000', offsetX: 0, offsetY: 6 })
    .onClick(() => {
      postCardAction(this, {
        action: 'router',
        abilityName: 'EntryAbility',
        params: {
          targetTab: 1
        }
      });
    })
  }
}
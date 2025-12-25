import { FocusModel } from './FocusModel';

@Component
export struct FocusPage {
  @Prop onNavigate: (tabIndex: number) => void = (i) => {};
  private model: FocusModel = new FocusModel();
  @State statusText: string = '空闲';
  @State remainText: string = '25:00';
  @State allowWater: boolean = true;

  async aboutToAppear() {
    await this.model.init();
    this.refresh();
    setInterval(() => {
      this.refresh();
      this.model.checkFinishAndHandle();
    }, 1000);
  }

  refresh() {
    this.statusText = this.model.currentStatusText();
    this.remainText = this.model.timer.pretty();
  }

  build() {
    Column({ space: 20 }) {
      Text(this.statusText).fontSize(20)
      Text(this.remainText).fontSize(50).fontWeight(FontWeight.Bold)

      Row({ space: 20 }) {
        Button('开始').onClick(() => this.model.startFocus())
        Button('暂停').onClick(() => this.model.pauseOrResume())
        Button('结束').onClick(() => this.model.stop())
      }

      Row() {
        Toggle({ type: ToggleType.Switch, isOn: this.allowWater })
          .onChange((v) => { this.model.allowWater = v; this.model.saveSettings(); })
        Text('允许喝水提醒').margin({ left: 10 })
      }
    }.padding(20).width('100%')
  }
}
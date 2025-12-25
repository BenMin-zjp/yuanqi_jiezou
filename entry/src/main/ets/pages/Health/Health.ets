import { HealthModel } from './HealthModel';

@Component // 注意：如果它是在 Dashboard 的 Tab 里使用，通常不需要 @Entry，这里去掉 @Entry 以避免冲突
export struct HealthPage { // ✅ 修改点1：加了 export，且改名为 HealthPage
  // 初始化模型
  @State model: HealthModel = new HealthModel();

  async aboutToAppear() {
    // 加载设置
    await this.model.loadSettings();
  }

  build() {
    Scroll() {
      Column({ space: 20 }) {
        // --- 标题 ---
        Text('健康管理')
          .fontSize(24)
          .fontWeight(FontWeight.Bold)
          .margin({ top: 20, bottom: 10 })

        // --- 睡眠连续打卡 ---
        Row() {
          Column() {
            Text('连续达成')
              .fontSize(14)
              .fontColor(Color.Gray)
            // ✅ 正确写法: 直接调用变量
            Text(`${this.model.sleepStreak}`)
              .fontSize(32)
              .fontWeight(FontWeight.Bold)
              .fontColor('#007DFF')
            Text('天')
              .fontSize(14)
              .fontColor(Color.Gray)
          }
          .alignItems(HorizontalAlign.Start)
        }
        .width('90%')
        .padding(20)
        .backgroundColor(Color.White)
        .borderRadius(16)
        .shadow({ radius: 4, color: '#1A000000', offsetY: 2 })

        // --- 最近7天睡眠质量 ---
        Column() {
          Text('最近7天睡眠质量')
            .fontSize(16)
            .fontWeight(FontWeight.Medium)
            .width('100%')
            .margin({ bottom: 15 })

          Row({ space: 8 }) {
            // ✅ 正确写法: 指定类型 number
            ForEach(this.model.sleepLast7Quality, (item: number, index: number) => {
              Column() {
                // 模拟柱状图
                Column()
                  .width(8)
                  .height(item * 0.8 + 10)
                  .backgroundColor(item > 80 ? '#007DFF' : '#FFC107')
                  .borderRadius(4)

                Text(`${item}`)
                  .fontSize(10)
                  .fontColor(Color.Gray)
                  .margin({ top: 4 })
              }
              .justifyContent(FlexAlign.End)
              .height(100)
            })
          }
          .width('100%')
          .justifyContent(FlexAlign.SpaceBetween)
        }
        .width('90%')
        .padding(20)
        .backgroundColor(Color.White)
        .borderRadius(16)
        .shadow({ radius: 4, color: '#1A000000', offsetY: 2 })

        // --- 喝水提醒开关 ---
        Row() {
          Text('喝水提醒')
            .fontSize(16)
            .fontWeight(FontWeight.Medium)
          Blank()
          Toggle({ type: ToggleType.Switch, isOn: this.model.waterEnabled })
            .onChange((isOn: boolean) => {
              this.model.waterEnabled = isOn;
              this.model.saveSettings();
            })
        }
        .width('90%')
        .padding({ left: 20, right: 20, top: 15, bottom: 15 })
        .backgroundColor(Color.White)
        .borderRadius(16)

        // --- 久坐提醒开关 ---
        Row() {
          Text('久坐提醒')
            .fontSize(16)
            .fontWeight(FontWeight.Medium)
          Blank()
          Toggle({ type: ToggleType.Switch, isOn: this.model.standEnabled })
            .onChange((isOn: boolean) => {
              this.model.standEnabled = isOn;
              this.model.saveSettings();
            })
        }
        .width('90%')
        .padding({ left: 20, right: 20, top: 15, bottom: 15 })
        .backgroundColor(Color.White)
        .borderRadius(16)
      }
      .width('100%')
      .padding({ bottom: 50 })
    }
    .width('100%')
    .height('100%')
    .backgroundColor('#F1F3F5')
  }
}
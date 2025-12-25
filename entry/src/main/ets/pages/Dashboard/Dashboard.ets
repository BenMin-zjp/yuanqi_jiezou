import { common } from '@kit.AbilityKit';
import { DbManager } from '../Common/Database';
import { DashboardModel, TodayStats } from './DashboardModel';
import { FocusPage } from '../Focus/Focus';
import { TasksPage } from '../Tasks/Tasks';
import { HealthPage } from '../Health/Health';
import { BarChart, LineChart } from '../../common/ChartComponent';
import { WidgetUtil } from '../../common/Utilities';

@Entry
@Component
export struct Dashboard {
  @StorageLink('targetTab') targetTab: number = 0;
  @State currentIndex: number = 0;
  private tabsController: TabsController = new TabsController();

  @State stats: TodayStats = {
    focusMin: 0, pomodoros: 0, water: 0, stand: 0, sleepDone: false
  };

  @State labels7: string[] = [];
  @State focus7: number[] = [];
  @State water7: number[] = [];
  @State stand7: number[] = [];

  async aboutToAppear() {
    const ctx = this.getUIContext().getHostContext() as common.UIAbilityContext;
    await DbManager.init(ctx);
    if (this.targetTab && this.targetTab >= 0) {
      this.currentIndex = this.targetTab;
      this.targetTab = 0;
      this.tabsController.changeIndex(this.currentIndex);
    }
    await this.refreshAll();
  }

  private async refreshAll() {
    this.stats = await DashboardModel.loadTodayStats();
    const charts = await DashboardModel.loadCharts();
    this.labels7 = charts.focus7.labels;
    this.focus7 = charts.focus7.values;
    this.water7 = charts.water7.values;
    this.stand7 = charts.stand7.values;
    await WidgetUtil.setWidgetState('idle', 0, this.stats.focusMin);
    await WidgetUtil.updateAllWidgets();
  }

  build() {
    Column() {
      Tabs({ barPosition: BarPosition.End, controller: this.tabsController }) {
        // Tab 1: 首页
        TabContent() {
          Scroll() {
            Column({ space: 12 }) {
              Text('元气节奏').fontSize(24).fontWeight(FontWeight.Bold).margin({ top: 8 })

              // 统计卡片
              Column({ space: 6 }) {
                Text('今日统计').fontSize(18).fontWeight(FontWeight.Medium)
                Text(`专注分钟：${this.stats.focusMin}  | 番茄数：${this.stats.pomodoros}`).fontSize(14)
                Text(`喝水：${this.stats.water} 次 | 起身：${this.stats.stand} 次`).fontSize(14)
              }
              .padding(14).borderRadius(14).backgroundColor('#F5F5F5').width('100%').alignItems(HorizontalAlign.Start)

              // 按钮组：使用 Flex + Wrap 替代 Row + flexWrap
              Flex({ wrap: FlexWrap.Wrap, justifyContent: FlexAlign.Start }) {
                Button('开始专注').onClick(() => this.tabsController.changeIndex(1)).margin({ right: 10, bottom: 10 })
                Button('喝水打卡').onClick(() => this.tabsController.changeIndex(3)).margin({ right: 10, bottom: 10 })
                Button('起身打卡').onClick(() => this.tabsController.changeIndex(3)).margin({ right: 10, bottom: 10 })
                Button('睡眠打卡').onClick(() => this.tabsController.changeIndex(3)).margin({ right: 10, bottom: 10 })
              }

              // 图表
              Column({ space: 12 }) {
                Text('近 7 天').fontSize(18).fontWeight(FontWeight.Medium)
                BarChart({ title: '专注(分钟)', data: this.focus7, labels: this.labels7, chartHeight: 180 })
                LineChart({ title: '喝水/起身', seriesA: this.water7, seriesB: this.stand7, labels: this.labels7, chartHeight: 180 })
              }
              .padding(14).borderRadius(14).backgroundColor('#F5F5F5').width('100%').alignItems(HorizontalAlign.Start)

              Button('刷新数据').onClick(async () => { await this.refreshAll(); })
            }
            .padding(12).width('100%')
          }.align(Alignment.TopStart)
        }.tabBar('首页')

        // Tab 2: 专注
        TabContent() {
          FocusPage({ onNavigate: (idx: number) => this.tabsController.changeIndex(idx) })
        }.tabBar('专注')

        // Tab 3: 任务
        TabContent() {
          TasksPage()
        }.tabBar('任务')

        // Tab 4: 健康
        TabContent() {
          HealthPage()
        }.tabBar('健康')
      }
      .barMode(BarMode.Fixed)
    }
    .width('100%').height('100%')
  }
}
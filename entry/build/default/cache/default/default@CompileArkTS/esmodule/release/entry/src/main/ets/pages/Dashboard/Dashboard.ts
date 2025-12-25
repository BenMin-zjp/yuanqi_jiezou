if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface Dashboard_Params {
    targetTab?: number;
    currentIndex?: number;
    tabsController?: TabsController;
    stats?: TodayStats;
    labels7?: string[];
    focus7?: number[];
    water7?: number[];
    stand7?: number[];
}
import type common from "@ohos:app.ability.common";
import { DbManager } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/pages/Common/Database";
import { DashboardModel } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/pages/Dashboard/DashboardModel";
import type { TodayStats } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/pages/Dashboard/DashboardModel";
import { FocusPage } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/pages/Focus/Focus";
import { TasksPage } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/pages/Tasks/Tasks";
import { HealthPage } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/pages/Health/Health";
import { BarChart, LineChart } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/common/ChartComponent";
import { WidgetUtil } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/common/Utilities";
export class Dashboard extends ViewPU {
    constructor(z9, a10, b10, c10 = -1, d10 = undefined, e10) {
        super(z9, b10, c10, e10);
        if (typeof d10 === "function") {
            this.paramsGenerator_ = d10;
        }
        this.__targetTab = this.createStorageLink('targetTab', 0, "targetTab");
        this.__currentIndex = new ObservedPropertySimplePU(0, this, "currentIndex");
        this.tabsController = new TabsController();
        this.__stats = new ObservedPropertyObjectPU({
            focusMin: 0, pomodoros: 0, water: 0, stand: 0, sleepDone: false
        }, this, "stats");
        this.__labels7 = new ObservedPropertyObjectPU([], this, "labels7");
        this.__focus7 = new ObservedPropertyObjectPU([], this, "focus7");
        this.__water7 = new ObservedPropertyObjectPU([], this, "water7");
        this.__stand7 = new ObservedPropertyObjectPU([], this, "stand7");
        this.setInitiallyProvidedValue(a10);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(y9: Dashboard_Params) {
        if (y9.currentIndex !== undefined) {
            this.currentIndex = y9.currentIndex;
        }
        if (y9.tabsController !== undefined) {
            this.tabsController = y9.tabsController;
        }
        if (y9.stats !== undefined) {
            this.stats = y9.stats;
        }
        if (y9.labels7 !== undefined) {
            this.labels7 = y9.labels7;
        }
        if (y9.focus7 !== undefined) {
            this.focus7 = y9.focus7;
        }
        if (y9.water7 !== undefined) {
            this.water7 = y9.water7;
        }
        if (y9.stand7 !== undefined) {
            this.stand7 = y9.stand7;
        }
    }
    updateStateVars(x9: Dashboard_Params) {
    }
    purgeVariableDependenciesOnElmtId(w9) {
        this.__targetTab.purgeDependencyOnElmtId(w9);
        this.__currentIndex.purgeDependencyOnElmtId(w9);
        this.__stats.purgeDependencyOnElmtId(w9);
        this.__labels7.purgeDependencyOnElmtId(w9);
        this.__focus7.purgeDependencyOnElmtId(w9);
        this.__water7.purgeDependencyOnElmtId(w9);
        this.__stand7.purgeDependencyOnElmtId(w9);
    }
    aboutToBeDeleted() {
        this.__targetTab.aboutToBeDeleted();
        this.__currentIndex.aboutToBeDeleted();
        this.__stats.aboutToBeDeleted();
        this.__labels7.aboutToBeDeleted();
        this.__focus7.aboutToBeDeleted();
        this.__water7.aboutToBeDeleted();
        this.__stand7.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __targetTab: ObservedPropertyAbstractPU<number>;
    get targetTab() {
        return this.__targetTab.get();
    }
    set targetTab(v9: number) {
        this.__targetTab.set(v9);
    }
    private __currentIndex: ObservedPropertySimplePU<number>;
    get currentIndex() {
        return this.__currentIndex.get();
    }
    set currentIndex(u9: number) {
        this.__currentIndex.set(u9);
    }
    private tabsController: TabsController;
    private __stats: ObservedPropertyObjectPU<TodayStats>;
    get stats() {
        return this.__stats.get();
    }
    set stats(t9: TodayStats) {
        this.__stats.set(t9);
    }
    private __labels7: ObservedPropertyObjectPU<string[]>;
    get labels7() {
        return this.__labels7.get();
    }
    set labels7(s9: string[]) {
        this.__labels7.set(s9);
    }
    private __focus7: ObservedPropertyObjectPU<number[]>;
    get focus7() {
        return this.__focus7.get();
    }
    set focus7(r9: number[]) {
        this.__focus7.set(r9);
    }
    private __water7: ObservedPropertyObjectPU<number[]>;
    get water7() {
        return this.__water7.get();
    }
    set water7(q9: number[]) {
        this.__water7.set(q9);
    }
    private __stand7: ObservedPropertyObjectPU<number[]>;
    get stand7() {
        return this.__stand7.get();
    }
    set stand7(p9: number[]) {
        this.__stand7.set(p9);
    }
    async aboutToAppear() {
        const o9 = this.getUIContext().getHostContext() as common.UIAbilityContext;
        await DbManager.init(o9);
        if (this.targetTab && this.targetTab >= 0) {
            this.currentIndex = this.targetTab;
            this.targetTab = 0;
            this.tabsController.changeIndex(this.currentIndex);
        }
        await this.refreshAll();
    }
    private async refreshAll() {
        this.stats = await DashboardModel.loadTodayStats();
        const n9 = await DashboardModel.loadCharts();
        this.labels7 = n9.focus7.labels;
        this.focus7 = n9.focus7.values;
        this.water7 = n9.water7.values;
        this.stand7 = n9.stand7.values;
        await WidgetUtil.setWidgetState('idle', 0, this.stats.focusMin);
        await WidgetUtil.updateAllWidgets();
    }
    initialRender() {
        this.observeComponentCreation2((l9, m9) => {
            Column.create();
            Column.width('100%');
            Column.height('100%');
        }, Column);
        this.observeComponentCreation2((j9, k9) => {
            Tabs.create({ barPosition: BarPosition.End, controller: this.tabsController });
            Tabs.barMode(BarMode.Fixed);
        }, Tabs);
        this.observeComponentCreation2((v7, w7) => {
            TabContent.create(() => {
                this.observeComponentCreation2((h9, i9) => {
                    Scroll.create();
                    Scroll.align(Alignment.TopStart);
                }, Scroll);
                this.observeComponentCreation2((f9, g9) => {
                    Column.create({ space: 12 });
                    Column.padding(12);
                    Column.width('100%');
                }, Column);
                this.observeComponentCreation2((d9, e9) => {
                    Text.create('元气节奏');
                    Text.fontSize(24);
                    Text.fontWeight(FontWeight.Bold);
                    Text.margin({ top: 8 });
                }, Text);
                Text.pop();
                this.observeComponentCreation2((b9, c9) => {
                    Column.create({ space: 6 });
                    Column.padding(14);
                    Column.borderRadius(14);
                    Column.backgroundColor('#F5F5F5');
                    Column.width('100%');
                    Column.alignItems(HorizontalAlign.Start);
                }, Column);
                this.observeComponentCreation2((z8, a9) => {
                    Text.create('今日统计');
                    Text.fontSize(18);
                    Text.fontWeight(FontWeight.Medium);
                }, Text);
                Text.pop();
                this.observeComponentCreation2((x8, y8) => {
                    Text.create(`专注分钟：${this.stats.focusMin}  | 番茄数：${this.stats.pomodoros}`);
                    Text.fontSize(14);
                }, Text);
                Text.pop();
                this.observeComponentCreation2((v8, w8) => {
                    Text.create(`喝水：${this.stats.water} 次 | 起身：${this.stats.stand} 次`);
                    Text.fontSize(14);
                }, Text);
                Text.pop();
                Column.pop();
                this.observeComponentCreation2((t8, u8) => {
                    Flex.create({ wrap: FlexWrap.Wrap, justifyContent: FlexAlign.Start });
                }, Flex);
                this.observeComponentCreation2((r8, s8) => {
                    Button.createWithLabel('开始专注');
                    Button.onClick(() => this.tabsController.changeIndex(1));
                    Button.margin({ right: 10, bottom: 10 });
                }, Button);
                Button.pop();
                this.observeComponentCreation2((p8, q8) => {
                    Button.createWithLabel('喝水打卡');
                    Button.onClick(() => this.tabsController.changeIndex(3));
                    Button.margin({ right: 10, bottom: 10 });
                }, Button);
                Button.pop();
                this.observeComponentCreation2((n8, o8) => {
                    Button.createWithLabel('起身打卡');
                    Button.onClick(() => this.tabsController.changeIndex(3));
                    Button.margin({ right: 10, bottom: 10 });
                }, Button);
                Button.pop();
                this.observeComponentCreation2((l8, m8) => {
                    Button.createWithLabel('睡眠打卡');
                    Button.onClick(() => this.tabsController.changeIndex(3));
                    Button.margin({ right: 10, bottom: 10 });
                }, Button);
                Button.pop();
                Flex.pop();
                this.observeComponentCreation2((j8, k8) => {
                    Column.create({ space: 12 });
                    Column.padding(14);
                    Column.borderRadius(14);
                    Column.backgroundColor('#F5F5F5');
                    Column.width('100%');
                    Column.alignItems(HorizontalAlign.Start);
                }, Column);
                this.observeComponentCreation2((h8, i8) => {
                    Text.create('近 7 天');
                    Text.fontSize(18);
                    Text.fontWeight(FontWeight.Medium);
                }, Text);
                Text.pop();
                {
                    this.observeComponentCreation2((d8, e8) => {
                        if (e8) {
                            let f8 = new BarChart(this, { title: '专注(分钟)', data: this.focus7, labels: this.labels7, chartHeight: 180 }, undefined, d8, () => { }, { page: "entry/src/main/ets/pages/Dashboard/Dashboard.ets", line: 76, col: 17 });
                            ViewPU.create(f8);
                            let g8 = () => {
                                return {
                                    title: '专注(分钟)',
                                    data: this.focus7,
                                    labels: this.labels7,
                                    chartHeight: 180
                                };
                            };
                            f8.paramsGenerator_ = g8;
                        }
                        else {
                            this.updateStateVarsOfChildByElmtId(d8, {
                                title: '专注(分钟)', data: this.focus7, labels: this.labels7, chartHeight: 180
                            });
                        }
                    }, { name: "BarChart" });
                }
                {
                    this.observeComponentCreation2((z7, a8) => {
                        if (a8) {
                            let b8 = new LineChart(this, { title: '喝水/起身', seriesA: this.water7, seriesB: this.stand7, labels: this.labels7, chartHeight: 180 }, undefined, z7, () => { }, { page: "entry/src/main/ets/pages/Dashboard/Dashboard.ets", line: 77, col: 17 });
                            ViewPU.create(b8);
                            let c8 = () => {
                                return {
                                    title: '喝水/起身',
                                    seriesA: this.water7,
                                    seriesB: this.stand7,
                                    labels: this.labels7,
                                    chartHeight: 180
                                };
                            };
                            b8.paramsGenerator_ = c8;
                        }
                        else {
                            this.updateStateVarsOfChildByElmtId(z7, {
                                title: '喝水/起身', seriesA: this.water7, seriesB: this.stand7, labels: this.labels7, chartHeight: 180
                            });
                        }
                    }, { name: "LineChart" });
                }
                Column.pop();
                this.observeComponentCreation2((x7, y7) => {
                    Button.createWithLabel('刷新数据');
                    Button.onClick(async () => { await this.refreshAll(); });
                }, Button);
                Button.pop();
                Column.pop();
                Scroll.pop();
            });
            TabContent.tabBar('首页');
        }, TabContent);
        TabContent.pop();
        this.observeComponentCreation2((m7, n7) => {
            TabContent.create(() => {
                {
                    this.observeComponentCreation2((o7, p7) => {
                        if (p7) {
                            let r7 = new FocusPage(this, { onNavigate: (u7: number) => this.tabsController.changeIndex(u7) }, undefined, o7, () => { }, { page: "entry/src/main/ets/pages/Dashboard/Dashboard.ets", line: 89, col: 11 });
                            ViewPU.create(r7);
                            let s7 = () => {
                                return {
                                    onNavigate: (t7: number) => this.tabsController.changeIndex(t7)
                                };
                            };
                            r7.paramsGenerator_ = s7;
                        }
                        else {
                            this.updateStateVarsOfChildByElmtId(o7, {
                                onNavigate: (q7: number) => this.tabsController.changeIndex(q7)
                            });
                        }
                    }, { name: "FocusPage" });
                }
            });
            TabContent.tabBar('专注');
        }, TabContent);
        TabContent.pop();
        this.observeComponentCreation2((g7, h7) => {
            TabContent.create(() => {
                {
                    this.observeComponentCreation2((i7, j7) => {
                        if (j7) {
                            let k7 = new TasksPage(this, {}, undefined, i7, () => { }, { page: "entry/src/main/ets/pages/Dashboard/Dashboard.ets", line: 94, col: 11 });
                            ViewPU.create(k7);
                            let l7 = () => {
                                return {};
                            };
                            k7.paramsGenerator_ = l7;
                        }
                        else {
                            this.updateStateVarsOfChildByElmtId(i7, {});
                        }
                    }, { name: "TasksPage" });
                }
            });
            TabContent.tabBar('任务');
        }, TabContent);
        TabContent.pop();
        this.observeComponentCreation2((a7, b7) => {
            TabContent.create(() => {
                {
                    this.observeComponentCreation2((c7, d7) => {
                        if (d7) {
                            let e7 = new HealthPage(this, {}, undefined, c7, () => { }, { page: "entry/src/main/ets/pages/Dashboard/Dashboard.ets", line: 99, col: 11 });
                            ViewPU.create(e7);
                            let f7 = () => {
                                return {};
                            };
                            e7.paramsGenerator_ = f7;
                        }
                        else {
                            this.updateStateVarsOfChildByElmtId(c7, {});
                        }
                    }, { name: "HealthPage" });
                }
            });
            TabContent.tabBar('健康');
        }, TabContent);
        TabContent.pop();
        Tabs.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    static getEntryName(): string {
        return "Dashboard";
    }
}
registerNamedRoute(() => new Dashboard(undefined, {}), "", { bundleName: "com.zjp.yuanqi_jiezou", moduleName: "entry", pagePath: "pages/Dashboard/Dashboard", pageFullPath: "entry/src/main/ets/pages/Dashboard/Dashboard", integratedHsp: "false", moduleType: "followWithHap" });

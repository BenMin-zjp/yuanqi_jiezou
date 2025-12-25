if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface FocusPage_Params {
    onNavigate?: (tabIndex: number) => void;
    model?: FocusModel;
    statusText?: string;
    remainText?: string;
    allowWater?: boolean;
}
import { FocusModel } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/pages/Focus/FocusModel";
export class FocusPage extends ViewPU {
    constructor(q11, r11, s11, t11 = -1, u11 = undefined, v11) {
        super(q11, s11, t11, v11);
        if (typeof u11 === "function") {
            this.paramsGenerator_ = u11;
        }
        this.__onNavigate = new SynchedPropertyObjectOneWayPU(r11.onNavigate, this, "onNavigate");
        this.model = new FocusModel();
        this.__statusText = new ObservedPropertySimplePU('空闲', this, "statusText");
        this.__remainText = new ObservedPropertySimplePU('25:00', this, "remainText");
        this.__allowWater = new ObservedPropertySimplePU(true, this, "allowWater");
        this.setInitiallyProvidedValue(r11);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(o11: FocusPage_Params) {
        if (o11.onNavigate === undefined) {
            this.__onNavigate.set((p11) => { });
        }
        if (o11.model !== undefined) {
            this.model = o11.model;
        }
        if (o11.statusText !== undefined) {
            this.statusText = o11.statusText;
        }
        if (o11.remainText !== undefined) {
            this.remainText = o11.remainText;
        }
        if (o11.allowWater !== undefined) {
            this.allowWater = o11.allowWater;
        }
    }
    updateStateVars(n11: FocusPage_Params) {
        this.__onNavigate.reset(n11.onNavigate);
    }
    purgeVariableDependenciesOnElmtId(m11) {
        this.__onNavigate.purgeDependencyOnElmtId(m11);
        this.__statusText.purgeDependencyOnElmtId(m11);
        this.__remainText.purgeDependencyOnElmtId(m11);
        this.__allowWater.purgeDependencyOnElmtId(m11);
    }
    aboutToBeDeleted() {
        this.__onNavigate.aboutToBeDeleted();
        this.__statusText.aboutToBeDeleted();
        this.__remainText.aboutToBeDeleted();
        this.__allowWater.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __onNavigate: SynchedPropertySimpleOneWayPU<(tabIndex: number) => void>;
    get onNavigate() {
        return this.__onNavigate.get();
    }
    set onNavigate(l11: (tabIndex: number) => void) {
        this.__onNavigate.set(l11);
    }
    private model: FocusModel;
    private __statusText: ObservedPropertySimplePU<string>;
    get statusText() {
        return this.__statusText.get();
    }
    set statusText(k11: string) {
        this.__statusText.set(k11);
    }
    private __remainText: ObservedPropertySimplePU<string>;
    get remainText() {
        return this.__remainText.get();
    }
    set remainText(j11: string) {
        this.__remainText.set(j11);
    }
    private __allowWater: ObservedPropertySimplePU<boolean>;
    get allowWater() {
        return this.__allowWater.get();
    }
    set allowWater(i11: boolean) {
        this.__allowWater.set(i11);
    }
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
    initialRender() {
        this.observeComponentCreation2((g11, h11) => {
            Column.create({ space: 20 });
            Column.padding(20);
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((e11, f11) => {
            Text.create(this.statusText);
            Text.fontSize(20);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((c11, d11) => {
            Text.create(this.remainText);
            Text.fontSize(50);
            Text.fontWeight(FontWeight.Bold);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((a11, b11) => {
            Row.create({ space: 20 });
        }, Row);
        this.observeComponentCreation2((y10, z10) => {
            Button.createWithLabel('开始');
            Button.onClick(() => this.model.startFocus());
        }, Button);
        Button.pop();
        this.observeComponentCreation2((w10, x10) => {
            Button.createWithLabel('暂停');
            Button.onClick(() => this.model.pauseOrResume());
        }, Button);
        Button.pop();
        this.observeComponentCreation2((u10, v10) => {
            Button.createWithLabel('结束');
            Button.onClick(() => this.model.stop());
        }, Button);
        Button.pop();
        Row.pop();
        this.observeComponentCreation2((s10, t10) => {
            Row.create();
        }, Row);
        this.observeComponentCreation2((p10, q10) => {
            Toggle.create({ type: ToggleType.Switch, isOn: this.allowWater });
            Toggle.onChange((r10) => { this.model.allowWater = r10; this.model.saveSettings(); });
        }, Toggle);
        Toggle.pop();
        this.observeComponentCreation2((n10, o10) => {
            Text.create('允许喝水提醒');
            Text.margin({ left: 10 });
        }, Text);
        Text.pop();
        Row.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}

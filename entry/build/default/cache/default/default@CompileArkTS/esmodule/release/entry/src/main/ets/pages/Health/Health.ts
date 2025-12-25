if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface HealthPage_Params {
    model?: HealthModel;
}
import { HealthModel } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/pages/Health/HealthModel";
export class HealthPage extends ViewPU {
    constructor(w14, x14, y14, z14 = -1, a15 = undefined, b15) {
        super(w14, y14, z14, b15);
        if (typeof a15 === "function") {
            this.paramsGenerator_ = a15;
        }
        this.__model = new ObservedPropertyObjectPU(new HealthModel(), this, "model");
        this.setInitiallyProvidedValue(x14);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(v14: HealthPage_Params) {
        if (v14.model !== undefined) {
            this.model = v14.model;
        }
    }
    updateStateVars(u14: HealthPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(t14) {
        this.__model.purgeDependencyOnElmtId(t14);
    }
    aboutToBeDeleted() {
        this.__model.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __model: ObservedPropertyObjectPU<HealthModel>;
    get model() {
        return this.__model.get();
    }
    set model(s14: HealthModel) {
        this.__model.set(s14);
    }
    async aboutToAppear() {
        await this.model.loadSettings();
    }
    initialRender() {
        this.observeComponentCreation2((q14, r14) => {
            Scroll.create();
            Scroll.width('100%');
            Scroll.height('100%');
            Scroll.backgroundColor('#F1F3F5');
        }, Scroll);
        this.observeComponentCreation2((o14, p14) => {
            Column.create({ space: 20 });
            Column.width('100%');
            Column.padding({ bottom: 50 });
        }, Column);
        this.observeComponentCreation2((m14, n14) => {
            Text.create('健康管理');
            Text.fontSize(24);
            Text.fontWeight(FontWeight.Bold);
            Text.margin({ top: 20, bottom: 10 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((k14, l14) => {
            Row.create();
            Row.width('90%');
            Row.padding(20);
            Row.backgroundColor(Color.White);
            Row.borderRadius(16);
            Row.shadow({ radius: 4, color: '#1A000000', offsetY: 2 });
        }, Row);
        this.observeComponentCreation2((i14, j14) => {
            Column.create();
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((g14, h14) => {
            Text.create('连续达成');
            Text.fontSize(14);
            Text.fontColor(Color.Gray);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((e14, f14) => {
            Text.create(`${this.model.sleepStreak}`);
            Text.fontSize(32);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor('#007DFF');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((c14, d14) => {
            Text.create('天');
            Text.fontSize(14);
            Text.fontColor(Color.Gray);
        }, Text);
        Text.pop();
        Column.pop();
        Row.pop();
        this.observeComponentCreation2((a14, b14) => {
            Column.create();
            Column.width('90%');
            Column.padding(20);
            Column.backgroundColor(Color.White);
            Column.borderRadius(16);
            Column.shadow({ radius: 4, color: '#1A000000', offsetY: 2 });
        }, Column);
        this.observeComponentCreation2((y13, z13) => {
            Text.create('最近7天睡眠质量');
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Medium);
            Text.width('100%');
            Text.margin({ bottom: 15 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((w13, x13) => {
            Row.create({ space: 8 });
            Row.width('100%');
            Row.justifyContent(FlexAlign.SpaceBetween);
        }, Row);
        this.observeComponentCreation2((k13, l13) => {
            ForEach.create();
            const m13 = (n13, o13: number) => {
                const p13 = n13;
                this.observeComponentCreation2((u13, v13) => {
                    Column.create();
                    Column.justifyContent(FlexAlign.End);
                    Column.height(100);
                }, Column);
                this.observeComponentCreation2((s13, t13) => {
                    Column.create();
                    Column.width(8);
                    Column.height(p13 * 0.8 + 10);
                    Column.backgroundColor(p13 > 80 ? '#007DFF' : '#FFC107');
                    Column.borderRadius(4);
                }, Column);
                Column.pop();
                this.observeComponentCreation2((q13, r13) => {
                    Text.create(`${p13}`);
                    Text.fontSize(10);
                    Text.fontColor(Color.Gray);
                    Text.margin({ top: 4 });
                }, Text);
                Text.pop();
                Column.pop();
            };
            this.forEachUpdateFunction(k13, this.model.sleepLast7Quality, m13, undefined, true, false);
        }, ForEach);
        ForEach.pop();
        Row.pop();
        Column.pop();
        this.observeComponentCreation2((i13, j13) => {
            Row.create();
            Row.width('90%');
            Row.padding({ left: 20, right: 20, top: 15, bottom: 15 });
            Row.backgroundColor(Color.White);
            Row.borderRadius(16);
        }, Row);
        this.observeComponentCreation2((g13, h13) => {
            Text.create('喝水提醒');
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Medium);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((e13, f13) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((b13, c13) => {
            Toggle.create({ type: ToggleType.Switch, isOn: this.model.waterEnabled });
            Toggle.onChange((d13: boolean) => {
                this.model.waterEnabled = d13;
                this.model.saveSettings();
            });
        }, Toggle);
        Toggle.pop();
        Row.pop();
        this.observeComponentCreation2((z12, a13) => {
            Row.create();
            Row.width('90%');
            Row.padding({ left: 20, right: 20, top: 15, bottom: 15 });
            Row.backgroundColor(Color.White);
            Row.borderRadius(16);
        }, Row);
        this.observeComponentCreation2((x12, y12) => {
            Text.create('久坐提醒');
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Medium);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((v12, w12) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((s12, t12) => {
            Toggle.create({ type: ToggleType.Switch, isOn: this.model.standEnabled });
            Toggle.onChange((u12: boolean) => {
                this.model.standEnabled = u12;
                this.model.saveSettings();
            });
        }, Toggle);
        Toggle.pop();
        Row.pop();
        Column.pop();
        Scroll.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}

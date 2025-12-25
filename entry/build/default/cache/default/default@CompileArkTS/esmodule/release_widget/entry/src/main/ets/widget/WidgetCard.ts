if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface WidgetCard_Params {
    statusText?: string;
    remainText?: string;
    todayFocusMin?: number;
}
let storageParams: Record<string, Object> = {
    'statusText': 'idle',
    'remainText': '25:00',
    'todayFocusMin': 0
};
let store = new LocalStorage(storageParams);
export class WidgetCard extends ViewPU {
    constructor(q, r, s, t = -1, u = undefined, v) {
        super(q, s, t, v);
        if (typeof u === "function") {
            this.paramsGenerator_ = u;
        }
        this.setInitiallyProvidedValue(r);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(p: WidgetCard_Params) {
    }
    updateStateVars(o: WidgetCard_Params) {
    }
    purgeVariableDependenciesOnElmtId(n) {
        this.__statusText.purgeDependencyOnElmtId(n);
        this.__remainText.purgeDependencyOnElmtId(n);
        this.__todayFocusMin.purgeDependencyOnElmtId(n);
    }
    aboutToBeDeleted() {
        this.__statusText.aboutToBeDeleted();
        this.__remainText.aboutToBeDeleted();
        this.__todayFocusMin.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __statusText: ObservedPropertyAbstractPU<string> = this.createLocalStorageProp<string>('statusText', 'idle', "statusText");
    get statusText() {
        return this.__statusText.get();
    }
    set statusText(m: string) {
        this.__statusText.set(m);
    }
    private __remainText: ObservedPropertyAbstractPU<string> = this.createLocalStorageProp<string>('remainText', '25:00', "remainText");
    get remainText() {
        return this.__remainText.get();
    }
    set remainText(l: string) {
        this.__remainText.set(l);
    }
    private __todayFocusMin: ObservedPropertyAbstractPU<number> = this.createLocalStorageProp<number>('todayFocusMin', 0, "todayFocusMin");
    get todayFocusMin() {
        return this.__todayFocusMin.get();
    }
    set todayFocusMin(k: number) {
        this.__todayFocusMin.set(k);
    }
    private statusPretty(): string {
        if (this.statusText === 'focus')
            return '专注中';
        if (this.statusText === 'break')
            return '休息中';
        if (this.statusText === 'paused')
            return '暂停';
        return '空闲';
    }
    initialRender() {
        this.observeComponentCreation2((i, j) => {
            Column.create({ space: 8 });
            Column.padding(14);
            Column.borderRadius(16);
            Column.backgroundColor('#FFFFFF');
            Column.shadow({ radius: 12, color: '#22000000', offsetX: 0, offsetY: 6 });
            Column.onClick(() => {
                postCardAction(this, {
                    action: 'router',
                    abilityName: 'EntryAbility',
                    params: {
                        targetTab: 1
                    }
                });
            });
        }, Column);
        this.observeComponentCreation2((g, h) => {
            Text.create('元气节奏');
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Bold);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((e, f) => {
            Text.create(`状态：${this.statusPretty()}`);
            Text.fontSize(14);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((c, d) => {
            Text.create(`剩余：${this.remainText}`);
            Text.fontSize(22);
            Text.fontWeight(FontWeight.Bold);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((a, b) => {
            Text.create(`今日专注：${this.todayFocusMin} 分钟`);
            Text.fontSize(12);
            Text.fontColor('#666');
        }, Text);
        Text.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    static getEntryName(): string {
        return "WidgetCard";
    }
}
ViewStackProcessor.StartGetAccessRecordingFor(ViewStackProcessor.AllocateNewElmetIdForNextComponent());
loadEtsCard(new WidgetCard(undefined, {}, store), "com.zjp.yuanqi_jiezou/entry/ets/widget/WidgetCard");
ViewStackProcessor.StopGetAccessRecording();

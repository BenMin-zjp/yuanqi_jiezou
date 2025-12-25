if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface LineChart_Params {
    seriesA?: number[];
    seriesB?: number[];
    labels?: string[];
    title?: string;
    chartHeight?: number;
    settings?: RenderingContextSettings;
    ctx?: CanvasRenderingContext2D;
}
interface BarChart_Params {
    data?: number[];
    labels?: string[];
    title?: string;
    chartHeight?: number;
    settings?: RenderingContextSettings;
    ctx?: CanvasRenderingContext2D;
}
export class BarChart extends ViewPU {
    constructor(t1, u1, v1, w1 = -1, x1 = undefined, y1) {
        super(t1, v1, w1, y1);
        if (typeof x1 === "function") {
            this.paramsGenerator_ = x1;
        }
        this.__data = new SynchedPropertyObjectOneWayPU(u1.data, this, "data");
        this.__labels = new SynchedPropertyObjectOneWayPU(u1.labels, this, "labels");
        this.__title = new SynchedPropertySimpleOneWayPU(u1.title, this, "title");
        this.__chartHeight = new SynchedPropertySimpleOneWayPU(u1.chartHeight, this, "chartHeight");
        this.settings = new RenderingContextSettings(true);
        this.ctx = new CanvasRenderingContext2D(this.settings);
        this.setInitiallyProvidedValue(u1);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(s1: BarChart_Params) {
        if (s1.data === undefined) {
            this.__data.set([]);
        }
        if (s1.labels === undefined) {
            this.__labels.set([]);
        }
        if (s1.title === undefined) {
            this.__title.set('');
        }
        if (s1.chartHeight === undefined) {
            this.__chartHeight.set(180);
        }
        if (s1.settings !== undefined) {
            this.settings = s1.settings;
        }
        if (s1.ctx !== undefined) {
            this.ctx = s1.ctx;
        }
    }
    updateStateVars(r1: BarChart_Params) {
        this.__data.reset(r1.data);
        this.__labels.reset(r1.labels);
        this.__title.reset(r1.title);
        this.__chartHeight.reset(r1.chartHeight);
    }
    purgeVariableDependenciesOnElmtId(q1) {
        this.__data.purgeDependencyOnElmtId(q1);
        this.__labels.purgeDependencyOnElmtId(q1);
        this.__title.purgeDependencyOnElmtId(q1);
        this.__chartHeight.purgeDependencyOnElmtId(q1);
    }
    aboutToBeDeleted() {
        this.__data.aboutToBeDeleted();
        this.__labels.aboutToBeDeleted();
        this.__title.aboutToBeDeleted();
        this.__chartHeight.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __data: SynchedPropertySimpleOneWayPU<number[]>;
    get data() {
        return this.__data.get();
    }
    set data(p1: number[]) {
        this.__data.set(p1);
    }
    private __labels: SynchedPropertySimpleOneWayPU<string[]>;
    get labels() {
        return this.__labels.get();
    }
    set labels(o1: string[]) {
        this.__labels.set(o1);
    }
    private __title: SynchedPropertySimpleOneWayPU<string>;
    get title() {
        return this.__title.get();
    }
    set title(n1: string) {
        this.__title.set(n1);
    }
    private __chartHeight: SynchedPropertySimpleOneWayPU<number>;
    get chartHeight() {
        return this.__chartHeight.get();
    }
    set chartHeight(m1: number) {
        this.__chartHeight.set(m1);
    }
    private settings: RenderingContextSettings;
    private ctx: CanvasRenderingContext2D;
    private draw() {
        const e1 = 720;
        const f1 = this.chartHeight;
        this.ctx.clearRect(0, 0, e1, f1);
        this.ctx.fillStyle = '#CCCCCC';
        this.ctx.fillRect(0, f1 - 2, e1, 2);
        if (this.title) {
            this.ctx.fillStyle = '#000000';
            this.ctx.font = '24px sans-serif';
            this.ctx.fillText(this.title, 10, 30);
        }
        const g1 = this.data.length;
        if (g1 === 0)
            return;
        const h1 = Math.max(1, ...this.data);
        const i1 = (e1 - 40) / g1 * 0.6;
        const j1 = (e1 - 40) / g1;
        for (let k1 = 0; k1 < g1; k1++) {
            const l1 = (this.data[k1] / h1) * (f1 - 60);
            this.ctx.fillStyle = '#4CAF50';
            this.ctx.fillRect(20 + k1 * j1, f1 - 20 - l1, i1, l1);
            if (this.labels[k1]) {
                this.ctx.fillStyle = '#666666';
                this.ctx.fillText(this.labels[k1], 20 + k1 * j1, f1 - 2);
            }
        }
    }
    initialRender() {
        this.observeComponentCreation2((c1, d1) => {
            Column.create();
            Column.onAreaChange(() => this.draw());
        }, Column);
        this.observeComponentCreation2((a1, b1) => {
            Canvas.create(this.ctx);
            Canvas.width('100%');
            Canvas.height(this.chartHeight);
            Canvas.onReady(() => this.draw());
        }, Canvas);
        Canvas.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}
export class LineChart extends ViewPU {
    constructor(u, v, w, x = -1, y = undefined, z) {
        super(u, w, x, z);
        if (typeof y === "function") {
            this.paramsGenerator_ = y;
        }
        this.__seriesA = new SynchedPropertyObjectOneWayPU(v.seriesA, this, "seriesA");
        this.__seriesB = new SynchedPropertyObjectOneWayPU(v.seriesB, this, "seriesB");
        this.__labels = new SynchedPropertyObjectOneWayPU(v.labels, this, "labels");
        this.__title = new SynchedPropertySimpleOneWayPU(v.title, this, "title");
        this.__chartHeight = new SynchedPropertySimpleOneWayPU(v.chartHeight, this, "chartHeight");
        this.settings = new RenderingContextSettings(true);
        this.ctx = new CanvasRenderingContext2D(this.settings);
        this.setInitiallyProvidedValue(v);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(t: LineChart_Params) {
        if (t.seriesA === undefined) {
            this.__seriesA.set([]);
        }
        if (t.seriesB === undefined) {
            this.__seriesB.set([]);
        }
        if (t.labels === undefined) {
            this.__labels.set([]);
        }
        if (t.title === undefined) {
            this.__title.set('');
        }
        if (t.chartHeight === undefined) {
            this.__chartHeight.set(180);
        }
        if (t.settings !== undefined) {
            this.settings = t.settings;
        }
        if (t.ctx !== undefined) {
            this.ctx = t.ctx;
        }
    }
    updateStateVars(s: LineChart_Params) {
        this.__seriesA.reset(s.seriesA);
        this.__seriesB.reset(s.seriesB);
        this.__labels.reset(s.labels);
        this.__title.reset(s.title);
        this.__chartHeight.reset(s.chartHeight);
    }
    purgeVariableDependenciesOnElmtId(r) {
        this.__seriesA.purgeDependencyOnElmtId(r);
        this.__seriesB.purgeDependencyOnElmtId(r);
        this.__labels.purgeDependencyOnElmtId(r);
        this.__title.purgeDependencyOnElmtId(r);
        this.__chartHeight.purgeDependencyOnElmtId(r);
    }
    aboutToBeDeleted() {
        this.__seriesA.aboutToBeDeleted();
        this.__seriesB.aboutToBeDeleted();
        this.__labels.aboutToBeDeleted();
        this.__title.aboutToBeDeleted();
        this.__chartHeight.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __seriesA: SynchedPropertySimpleOneWayPU<number[]>;
    get seriesA() {
        return this.__seriesA.get();
    }
    set seriesA(q: number[]) {
        this.__seriesA.set(q);
    }
    private __seriesB: SynchedPropertySimpleOneWayPU<number[]>;
    get seriesB() {
        return this.__seriesB.get();
    }
    set seriesB(p: number[]) {
        this.__seriesB.set(p);
    }
    private __labels: SynchedPropertySimpleOneWayPU<string[]>;
    get labels() {
        return this.__labels.get();
    }
    set labels(o: string[]) {
        this.__labels.set(o);
    }
    private __title: SynchedPropertySimpleOneWayPU<string>;
    get title() {
        return this.__title.get();
    }
    set title(n: string) {
        this.__title.set(n);
    }
    private __chartHeight: SynchedPropertySimpleOneWayPU<number>;
    get chartHeight() {
        return this.__chartHeight.get();
    }
    set chartHeight(m: number) {
        this.__chartHeight.set(m);
    }
    private settings: RenderingContextSettings;
    private ctx: CanvasRenderingContext2D;
    private draw() {
        const e = 720;
        const f = this.chartHeight;
        this.ctx.clearRect(0, 0, e, f);
        this.ctx.fillStyle = '#CCCCCC';
        this.ctx.fillRect(0, f - 2, e, 2);
        if (this.title) {
            this.ctx.fillStyle = '#000000';
            this.ctx.font = '24px sans-serif';
            this.ctx.fillText(this.title, 10, 30);
        }
        const g = Math.max(1, this.labels.length);
        const h = (e - 40) / g;
        const i = Math.max(1, ...this.seriesA, ...this.seriesB);
        this.ctx.strokeStyle = '#2196F3';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        for (let j = 0; j < this.seriesA.length; j++) {
            const k = 20 + j * h;
            const l = f - 20 - (this.seriesA[j] / i) * (f - 60);
            if (j === 0)
                this.ctx.moveTo(k, l);
            else
                this.ctx.lineTo(k, l);
        }
        this.ctx.stroke();
    }
    initialRender() {
        this.observeComponentCreation2((c, d) => {
            Column.create();
            Column.onAreaChange(() => this.draw());
        }, Column);
        this.observeComponentCreation2((a, b) => {
            Canvas.create(this.ctx);
            Canvas.width('100%');
            Canvas.height(this.chartHeight);
            Canvas.onReady(() => this.draw());
        }, Canvas);
        Canvas.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}

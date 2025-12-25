if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface TasksPage_Params {
    model?: TasksModel;
    tasks?: Task[];
    filter?: TaskFilter;
    showAdd?: boolean;
    newTitle?: string;
}
import { TasksModel } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/pages/Tasks/TasksModel";
import type { TaskFilter } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/pages/Tasks/TasksModel";
import type { Task } from '../Common/TaskDao';
export class TasksPage extends ViewPU {
    constructor(k17, l17, m17, n17 = -1, o17 = undefined, p17) {
        super(k17, m17, n17, p17);
        if (typeof o17 === "function") {
            this.paramsGenerator_ = o17;
        }
        this.model = new TasksModel();
        this.__tasks = new ObservedPropertyObjectPU([], this, "tasks");
        this.__filter = new ObservedPropertySimplePU('today', this, "filter");
        this.__showAdd = new ObservedPropertySimplePU(false, this, "showAdd");
        this.__newTitle = new ObservedPropertySimplePU('', this, "newTitle");
        this.setInitiallyProvidedValue(l17);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(j17: TasksPage_Params) {
        if (j17.model !== undefined) {
            this.model = j17.model;
        }
        if (j17.tasks !== undefined) {
            this.tasks = j17.tasks;
        }
        if (j17.filter !== undefined) {
            this.filter = j17.filter;
        }
        if (j17.showAdd !== undefined) {
            this.showAdd = j17.showAdd;
        }
        if (j17.newTitle !== undefined) {
            this.newTitle = j17.newTitle;
        }
    }
    updateStateVars(i17: TasksPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(h17) {
        this.__tasks.purgeDependencyOnElmtId(h17);
        this.__filter.purgeDependencyOnElmtId(h17);
        this.__showAdd.purgeDependencyOnElmtId(h17);
        this.__newTitle.purgeDependencyOnElmtId(h17);
    }
    aboutToBeDeleted() {
        this.__tasks.aboutToBeDeleted();
        this.__filter.aboutToBeDeleted();
        this.__showAdd.aboutToBeDeleted();
        this.__newTitle.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private model: TasksModel;
    private __tasks: ObservedPropertyObjectPU<Task[]>;
    get tasks() {
        return this.__tasks.get();
    }
    set tasks(g17: Task[]) {
        this.__tasks.set(g17);
    }
    private __filter: ObservedPropertySimplePU<TaskFilter>;
    get filter() {
        return this.__filter.get();
    }
    set filter(f17: TaskFilter) {
        this.__filter.set(f17);
    }
    private __showAdd: ObservedPropertySimplePU<boolean>;
    get showAdd() {
        return this.__showAdd.get();
    }
    set showAdd(e17: boolean) {
        this.__showAdd.set(e17);
    }
    private __newTitle: ObservedPropertySimplePU<string>;
    get newTitle() {
        return this.__newTitle.get();
    }
    set newTitle(d17: string) {
        this.__newTitle.set(d17);
    }
    async aboutToAppear() { await this.reload(); }
    private async reload() {
        this.model.filter = this.filter;
        this.tasks = await this.model.list();
    }
    initialRender() {
        this.observeComponentCreation2((b17, c17) => {
            Column.create({ space: 10 });
            Column.padding(12);
            Column.height('100%');
        }, Column);
        this.observeComponentCreation2((z16, a17) => {
            Text.create('任务清单');
            Text.fontSize(22);
            Text.fontWeight(FontWeight.Bold);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((x16, y16) => {
            Row.create({ space: 10 });
        }, Row);
        this.observeComponentCreation2((t16, u16) => {
            Select.create([{ value: 'today' }, { value: 'all' }]);
            Select.value(this.filter);
            Select.onSelect((v16, w16) => {
                this.filter = w16 as TaskFilter;
                this.reload();
            });
        }, Select);
        Select.pop();
        this.observeComponentCreation2((r16, s16) => {
            Button.createWithLabel('新增');
            Button.onClick(() => { this.showAdd = true; });
        }, Button);
        Button.pop();
        Row.pop();
        this.observeComponentCreation2((p16, q16) => {
            List.create();
            List.layoutWeight(1);
        }, List);
        this.observeComponentCreation2((s15, t15) => {
            ForEach.create();
            const u15 = v15 => {
                const w15 = v15;
                {
                    const x15 = (n16, o16) => {
                        ViewStackProcessor.StartGetAccessRecordingFor(n16);
                        ListItem.create(z15, true);
                        if (!o16) {
                            ListItem.pop();
                        }
                        ViewStackProcessor.StopGetAccessRecording();
                    };
                    const y15 = (l16, m16) => {
                        ListItem.create(z15, true);
                        ListItem.margin({ bottom: 8 });
                    };
                    const z15 = (a16, b16) => {
                        x15(a16, b16);
                        this.observeComponentCreation2((j16, k16) => {
                            Row.create();
                            Row.padding(10);
                            Row.backgroundColor('#F0F0F0');
                            Row.borderRadius(10);
                            Row.width('100%');
                        }, Row);
                        this.observeComponentCreation2((g16, h16) => {
                            Checkbox.create({ name: String(w15.id) });
                            Checkbox.select(w15.done === 1);
                            Checkbox.onChange(async (i16) => {
                                await this.model.toggleDone(w15.id, i16);
                                await this.reload();
                            });
                        }, Checkbox);
                        Checkbox.pop();
                        this.observeComponentCreation2((e16, f16) => {
                            Text.create(w15.title);
                            Text.fontSize(18);
                            Text.layoutWeight(1);
                            Text.margin({ left: 10 });
                        }, Text);
                        Text.pop();
                        this.observeComponentCreation2((c16, d16) => {
                            Button.createWithLabel('删');
                            Button.onClick(async () => {
                                await this.model.remove(w15.id);
                                await this.reload();
                            });
                            Button.backgroundColor(Color.Red);
                            Button.width(60);
                        }, Button);
                        Button.pop();
                        Row.pop();
                        ListItem.pop();
                    };
                    this.observeComponentCreation2(y15, ListItem);
                    ListItem.pop();
                }
            };
            this.forEachUpdateFunction(s15, this.tasks, u15);
        }, ForEach);
        ForEach.pop();
        List.pop();
        this.observeComponentCreation2((f15, g15) => {
            If.create();
            if (this.showAdd) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((q15, r15) => {
                        Column.create({ space: 10 });
                        Column.padding(20);
                        Column.backgroundColor('#FFFFFF');
                        Column.shadow({ radius: 20 });
                        Column.position({ x: 0, y: 100 });
                        Column.width('100%');
                    }, Column);
                    this.observeComponentCreation2((n15, o15) => {
                        TextInput.create({ placeholder: '输入任务标题', text: this.newTitle });
                        TextInput.onChange((p15) => this.newTitle = p15);
                    }, TextInput);
                    this.observeComponentCreation2((l15, m15) => {
                        Row.create({ space: 20 });
                    }, Row);
                    this.observeComponentCreation2((j15, k15) => {
                        Button.createWithLabel('取消');
                        Button.onClick(() => this.showAdd = false);
                        Button.backgroundColor(Color.Gray);
                    }, Button);
                    Button.pop();
                    this.observeComponentCreation2((h15, i15) => {
                        Button.createWithLabel('保存');
                        Button.onClick(async () => {
                            if (this.newTitle) {
                                await this.model.add(this.newTitle, '', 2, 0, 0);
                                this.newTitle = '';
                                this.showAdd = false;
                                await this.reload();
                            }
                        });
                    }, Button);
                    Button.pop();
                    Row.pop();
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}

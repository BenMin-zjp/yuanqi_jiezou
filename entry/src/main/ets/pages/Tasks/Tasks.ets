import { TasksModel, TaskFilter } from './TasksModel';
import type { Task } from '../Common/TaskDao';

@Component
export struct TasksPage {
  private model: TasksModel = new TasksModel();
  @State tasks: Task[] = [];
  @State filter: TaskFilter = 'today';
  @State showAdd: boolean = false;
  @State newTitle: string = '';

  async aboutToAppear() { await this.reload(); }
  private async reload() {
    this.model.filter = this.filter;
    this.tasks = await this.model.list();
  }

  build() {
    Column({ space: 10 }) {
      Text('任务清单').fontSize(22).fontWeight(FontWeight.Bold)

      Row({ space: 10 }) {
        Select([{ value: 'today' }, { value: 'all' }])
          .value(this.filter)
          .onSelect((index, value) => {
            this.filter = value as TaskFilter;
            this.reload();
          })
        Button('新增').onClick(() => { this.showAdd = true; })
      }

      List() {
        ForEach(this.tasks, (t: Task) => {
          ListItem() {
            Row() {
              Checkbox({ name: String(t.id) })
                .select(t.done === 1)
                .onChange(async (v) => {
                  await this.model.toggleDone(t.id, v);
                  await this.reload();
                })
              Text(t.title).fontSize(18).layoutWeight(1).margin({ left: 10 })
              Button('删').onClick(async () => {
                await this.model.remove(t.id);
                await this.reload();
              }).backgroundColor(Color.Red).width(60)
            }
            .padding(10).backgroundColor('#F0F0F0').borderRadius(10).width('100%')
          }.margin({ bottom: 8 })
        })
      }.layoutWeight(1)

      if (this.showAdd) {
        Column({ space: 10 }) {
          TextInput({ placeholder: '输入任务标题', text: this.newTitle })
            .onChange((v) => this.newTitle = v)
          Row({ space: 20 }) {
            Button('取消').onClick(() => this.showAdd = false).backgroundColor(Color.Gray)
            Button('保存').onClick(async () => {
              if (this.newTitle) {
                await this.model.add(this.newTitle, '', 2, 0, 0);
                this.newTitle = '';
                this.showAdd = false;
                await this.reload();
              }
            })
          }
        }.padding(20).backgroundColor('#FFFFFF').shadow({radius: 20})
        .position({x: 0, y: 100}).width('100%')
      }
    }.padding(12).height('100%')
  }
}
import { relationalStore } from '@kit.ArkData';
import { common } from '@kit.AbilityKit';
import { setAppContext } from '../../common/Utilities';

/**
 * RDB（RelationalStore）封装
 * - init(context) 必须先调用一次
 * - get() 获取 RdbStore
 */
export class DbManager {
  private static store: relationalStore.RdbStore | null = null;
  private static inited: boolean = false;

  static async init(ctx: common.UIAbilityContext): Promise<void> {
    if (this.inited) return;
    this.inited = true;

    // 让全局工具能拿到 context（通知/Prefs 等都要用）
    setAppContext(ctx);

    const config: relationalStore.StoreConfig = {
      name: 'yuanqi.db',
      securityLevel: relationalStore.SecurityLevel.S1
    };

    this.store = await relationalStore.getRdbStore(ctx, config);
    await this.createTables();
  }

  static get(): relationalStore.RdbStore {
    if (!this.store) {
      throw new Error('DbManager not initialized. Call DbManager.init(context) first.');
    }
    return this.store;
  }

  private static async createTables(): Promise<void> {
    const s = this.get();

    // tasks
    await s.executeSql(`
      CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        note TEXT,
        priority INTEGER DEFAULT 2,
        est_pomodoros INTEGER DEFAULT 0,
        due_ts INTEGER DEFAULT 0,
        done INTEGER DEFAULT 0,
        created_ts INTEGER NOT NULL,
        done_ts INTEGER DEFAULT 0
      )
    `);

    // focus sessions
    await s.executeSql(`
      CREATE TABLE IF NOT EXISTS focus_sessions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        phase TEXT NOT NULL,      -- focus / break
        start_ts INTEGER NOT NULL,
        end_ts INTEGER NOT NULL,
        duration_sec INTEGER NOT NULL,
        completed INTEGER DEFAULT 1
      )
    `);

    // health events
    await s.executeSql(`
      CREATE TABLE IF NOT EXISTS health_events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        type TEXT NOT NULL,       -- water / stand
        ts INTEGER NOT NULL
      )
    `);

    // sleep records
    await s.executeSql(`
      CREATE TABLE IF NOT EXISTS sleep_records (
        date TEXT PRIMARY KEY,    -- YYYY-MM-DD
        sleep_ts INTEGER NOT NULL,
        wake_ts INTEGER NOT NULL,
        quality INTEGER DEFAULT 3
      )
    `);
  }
}

export async function queryNumber(sql: string, args: any[] = []): Promise<number> {
  const rs = await DbManager.get().querySql(sql, args);
  try {
    if (rs.rowCount === 0) return 0;
    rs.goToFirstRow();
    return Number(rs.getLong(0));
  } finally {
    rs.close();
  }
}

export async function queryRows(sql: string, args: any[] = []): Promise<Record<string, any>[]> {
  const rs = await DbManager.get().querySql(sql, args);
  const out: Record<string, any>[] = [];
  try {
    if (rs.rowCount === 0) return out;
    rs.goToFirstRow();
    for (let i = 0; i < rs.rowCount; i++) {
      const row: Record<string, any> = {};
      for (let c = 0; c < rs.columnCount; c++) {
        const name = rs.getColumnName(c);
        const v = rs.getString(c); // 简化：全部先当 string 读
        row[name] = v;
      }
      out.push(row);
      rs.goToNextRow();
    }
    return out;
  } finally {
    rs.close();
  }
}

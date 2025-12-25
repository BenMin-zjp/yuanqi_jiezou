import relationalStore from "@ohos:data.relationalStore";
import type common from "@ohos:app.ability.common";
import { setAppContext } from "@bundle:com.zjp.yuanqi_jiezou/entry/ets/common/Utilities";
export class DbManager {
    private static store: relationalStore.RdbStore | null = null;
    private static inited: boolean = false;
    static async init(r4: common.UIAbilityContext): Promise<void> {
        if (this.inited)
            return;
        this.inited = true;
        setAppContext(r4);
        const s4: relationalStore.StoreConfig = {
            name: 'yuanqi.db',
            securityLevel: relationalStore.SecurityLevel.S1
        };
        this.store = await relationalStore.getRdbStore(r4, s4);
        await this.createTables();
    }
    static get(): relationalStore.RdbStore {
        if (!this.store) {
            throw new Error('DbManager not initialized. Call DbManager.init(context) first.');
        }
        return this.store;
    }
    private static async createTables(): Promise<void> {
        const q4 = this.get();
        await q4.executeSql(`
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
        await q4.executeSql(`
      CREATE TABLE IF NOT EXISTS focus_sessions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        phase TEXT NOT NULL,      -- focus / break
        start_ts INTEGER NOT NULL,
        end_ts INTEGER NOT NULL,
        duration_sec INTEGER NOT NULL,
        completed INTEGER DEFAULT 1
      )
    `);
        await q4.executeSql(`
      CREATE TABLE IF NOT EXISTS health_events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        type TEXT NOT NULL,       -- water / stand
        ts INTEGER NOT NULL
      )
    `);
        await q4.executeSql(`
      CREATE TABLE IF NOT EXISTS sleep_records (
        date TEXT PRIMARY KEY,    -- YYYY-MM-DD
        sleep_ts INTEGER NOT NULL,
        wake_ts INTEGER NOT NULL,
        quality INTEGER DEFAULT 3
      )
    `);
    }
}
export async function queryNumber(n4: string, o4: any[] = []): Promise<number> {
    const p4 = await DbManager.get().querySql(n4, o4);
    try {
        if (p4.rowCount === 0)
            return 0;
        p4.goToFirstRow();
        return Number(p4.getLong(0));
    }
    finally {
        p4.close();
    }
}
export async function queryRows(e4: string, f4: any[] = []): Promise<Record<string, any>[]> {
    const g4 = await DbManager.get().querySql(e4, f4);
    const h4: Record<string, any>[] = [];
    try {
        if (g4.rowCount === 0)
            return h4;
        g4.goToFirstRow();
        for (let i4 = 0; i4 < g4.rowCount; i4++) {
            const j4: Record<string, any> = {};
            for (let k4 = 0; k4 < g4.columnCount; k4++) {
                const l4 = g4.getColumnName(k4);
                const m4 = g4.getString(k4);
                j4[l4] = m4;
            }
            h4.push(j4);
            g4.goToNextRow();
        }
        return h4;
    }
    finally {
        g4.close();
    }
}

import { db } from '@/lib/db'

export type TableName = 'task_lists' | 'tasks'

export type Row = {
  id: string
  user_id: string
  version: number // 0 = never reached the server
  updated_at: string
  dirty?: number // 1 = local change not yet pushed
  parent_id?: string | null
}

export type Remote = {
  fetchAll(table: TableName): Promise<Row[]>
  fetchOne(table: TableName, id: string): Promise<Row | null>
  insert(table: TableName, row: Row): Promise<Row | null> // null = id already exists
  update(table: TableName, row: Row): Promise<Row | null> // null = version mismatch
}

const dates = ['created_at', 'updated_at', 'deleted_at', 'completed_at', 'due_at', 'start_at']

// Same date format everywhere, so string sorting works
function fromServer(row: Row): Row {
  const copy: Record<string, unknown> = { ...row, dirty: 0 }
  for (const key of dates) {
    const value = copy[key]
    if (typeof value === 'string') copy[key] = new Date(value).toISOString()
  }
  return copy as Row
}

const local = (name: TableName) => db.table<Row, string>(name)

async function pushRow(remote: Remote, name: TableName, row: Row) {
  const sent = { ...row }
  delete sent.dirty
  const saved =
    row.version === 0 ? await remote.insert(name, sent) : await remote.update(name, sent)
  const server = saved ? null : await remote.fetchOne(name, row.id)
  if (!saved && !server) throw new Error(`Could not sync a row in ${name}`)

  await db.transaction('rw', local(name), async () => {
    const current = await local(name).get(row.id)
    if (!current) return
    const unchanged = current.updated_at === row.updated_at
    if (saved) {
      await local(name).update(row.id, { version: saved.version, dirty: unchanged ? 0 : 1 })
    } else if (Date.parse(current.updated_at) > Date.parse(server!.updated_at)) {
      // Conflict, local is newer: retry on top of the server version
      await local(name).update(row.id, { version: server!.version })
    } else {
      // Conflict, server is newer: it wins
      await local(name).put(fromServer(server!))
    }
  })
}

// Parents must reach the server before their subtasks
function depth(row: Row, rows: Row[]): number {
  const parent = rows.find((r) => r.id === row.parent_id)
  return parent ? 1 + depth(parent, rows) : 0
}

export async function syncOnce(remote: Remote, userId: string) {
  let failure: unknown
  const tables: TableName[] = ['task_lists', 'tasks']

  for (const name of tables) {
    const rows = await local(name).where('user_id').equals(userId).toArray()
    const dirty = rows.filter((r) => r.dirty).sort((a, b) => depth(a, rows) - depth(b, rows))
    for (const row of dirty) {
      // One bad row must not block the rest
      await pushRow(remote, name, row).catch((err) => (failure = err))
    }
  }

  for (const name of tables) {
    const rows = await remote.fetchAll(name)
    await db.transaction('rw', local(name), async () => {
      for (const row of rows) {
        const current = await local(name).get(row.id)
        if (!current?.dirty) await local(name).put(fromServer(row))
      }
    })
  }

  if (failure) throw failure
}

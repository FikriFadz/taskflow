import { supabase } from '@/services/supabase/client'
import type { Remote, Row } from './engine'

const PAGE = 1000

export const supabaseRemote: Remote = {
  async fetchAll(table) {
    const rows: Row[] = []
    for (let from = 0; ; from += PAGE) {
      const { data, error } = await supabase
        .from(table)
        .select('*')
        .order('id')
        .range(from, from + PAGE - 1)
      if (error) throw error
      rows.push(...(data as Row[]))
      if (data.length < PAGE) return rows
    }
  },
  async fetchOne(table, id) {
    const { data, error } = await supabase.from(table).select('*').eq('id', id).maybeSingle()
    if (error) throw error
    return data as Row | null
  },
  async insert(table, row) {
    const { data, error } = await supabase.from(table).insert(row).select().single()
    if (error?.code === '23505') return null
    if (error) throw error
    return data as Row
  },
  async update(table, row) {
    const { data, error } = await supabase
      .from(table)
      .update(row)
      .eq('id', row.id)
      .eq('version', row.version)
      .select()
      .maybeSingle()
    if (error) throw error
    return data as Row | null
  },
}

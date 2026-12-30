// Simpan dalam UTC, papar dalam timezone peranti
export function toInputValue(iso: string | null) {
  if (!iso) return ''
  const date = new Date(iso)
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000)
  return local.toISOString().slice(0, 16)
}

export function fromInputValue(value: string) {
  return value ? new Date(value).toISOString() : null
}

export function formatDue(iso: string) {
  return new Intl.DateTimeFormat('ms-MY', { dateStyle: 'medium', timeStyle: 'short' }).format(
    new Date(iso),
  )
}

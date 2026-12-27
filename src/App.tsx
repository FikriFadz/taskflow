import { ThemeToggle } from '@/components/common/theme-toggle'

export default function App() {
  return (
    <main className="mx-auto max-w-lg space-y-4 px-4 py-16">
      <h1 className="text-3xl font-semibold">TaskFlow</h1>
      <p className="text-muted-foreground">Pilih tema untuk test.</p>
      <ThemeToggle />
    </main>
  )
}

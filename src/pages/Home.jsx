import { Trophy } from 'lucide-react'

// Temporary page that confirms the setup works. Replaced in step 5.
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-900 p-6 text-center text-amber-50">
      <Trophy className="size-12 text-amber-400" aria-hidden="true" />
      <h1 className="font-serif text-4xl sm:text-6xl">Football Through Time</h1>
      <p>Project setup is working.</p>
    </main>
  )
}

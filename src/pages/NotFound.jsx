import { Link } from 'react-router'

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-900 p-6 text-center text-amber-50">
      <h1 className="font-serif text-4xl">Page not found</h1>
      <Link to="/" className="underline">
        Back to home
      </Link>
    </main>
  )
}

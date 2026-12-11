import { Construction } from 'lucide-react'

export default function EmConstrucao({ titulo = 'Página' }) {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="rounded-3xl border border-brand-border bg-brand-cream p-10 text-center shadow-2xl">
        <div className="mx-auto mb-4 inline-flex rounded-2xl bg-brand-orange p-4 text-white shadow-md">
          <Construction className="h-8 w-8" />
        </div>
        <h1 className="text-2xl font-extrabold text-brand-blue">{titulo}</h1>
        <p className="mt-2 font-bold text-gray-600">Em construção.</p>
      </div>
    </div>
  )
}

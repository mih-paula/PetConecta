import { PawPrint } from 'lucide-react'
import DadosBasicosFields from './DadosBasicosFields'

export default function AnimalForm({
  titulo,
  valores,
  onChange,
  onSubmit,
  onCancelar,
  salvando,
  erro,
  textoBotao = 'Salvar Animal',
  children,
}) {
  return (
    <div className="rounded-3xl border border-brand-border bg-brand-cream p-8 shadow-2xl">
      <div className="mb-6 flex items-center gap-4 border-b border-brand-border pb-4">
        <div className="rounded-xl bg-brand-orange p-3 text-white shadow-md">
          <PawPrint className="h-6 w-6" />
        </div>
        <h1 className="text-2xl font-extrabold text-brand-blue">{titulo}</h1>
      </div>

      <form onSubmit={onSubmit} className="space-y-6">
        <DadosBasicosFields valores={valores} onChange={onChange} />

        {/* Seção de prontuário entra aqui quando o backend expuser o B1. */}
        {children}

        {erro && (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-brand-red">
            {erro}
          </p>
        )}

        <div className="flex justify-end gap-3 border-t border-brand-border pt-6">
          <button
            type="button"
            onClick={onCancelar}
            className="rounded-xl border-2 border-brand-blue px-6 py-2 font-extrabold text-brand-blue transition-colors hover:bg-brand-blue hover:text-white"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={salvando}
            className="rounded-xl bg-brand-orange px-6 py-2 font-extrabold text-white shadow-md transition-colors hover:bg-brand-hoverorange disabled:cursor-not-allowed disabled:opacity-60"
          >
            {salvando ? 'Salvando...' : textoBotao}
          </button>
        </div>
      </form>
    </div>
  )
}

import { useState } from 'react'
import { formatarData } from '../../utils/data'
import { rotuloTipo } from '../../utils/historico'

const botaoBase = 'rounded-lg px-3 py-1 text-xs font-extrabold transition-colors'

export default function HistoricoItem({ registro, onEditar, onExcluir, ocupado }) {
  const [confirmando, setConfirmando] = useState(false)

  return (
    <div className="relative pl-8">
      <div className="absolute -left-[14px] top-1 h-6 w-6 rounded-full border-4 border-brand-cream bg-brand-orange" />

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="mb-1 block text-xs font-extrabold text-brand-orange">
            {formatarData(registro.data)}
          </span>
          <h3 className="text-lg font-extrabold uppercase text-brand-blue">
            {rotuloTipo(registro.tipo)}
          </h3>
          {registro.descricao && (
            <p className="mb-1 text-sm font-bold text-gray-600">{registro.descricao}</p>
          )}
          <p className="text-xs font-bold text-gray-400">
            Emitido por: {registro.adicionadoPorNome ?? '—'}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {confirmando ? (
            <>
              <span className="text-xs font-bold text-red-600">Excluir este registro?</span>
              <button
                type="button"
                onClick={() => onExcluir(registro.idHistorico)}
                disabled={ocupado}
                className={`${botaoBase} bg-red-500 text-white hover:bg-red-600 disabled:opacity-60`}
              >
                Sim
              </button>
              <button
                type="button"
                onClick={() => setConfirmando(false)}
                disabled={ocupado}
                className={`${botaoBase} border-2 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white disabled:opacity-60`}
              >
                Não
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onEditar(registro)}
                disabled={ocupado}
                className={`${botaoBase} border-2 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white disabled:opacity-60`}
              >
                Editar
              </button>
              <button
                type="button"
                onClick={() => setConfirmando(true)}
                disabled={ocupado}
                className={`${botaoBase} border-2 border-brand-border text-gray-600 hover:border-red-400 hover:text-red-600 disabled:opacity-60`}
              >
                Excluir
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

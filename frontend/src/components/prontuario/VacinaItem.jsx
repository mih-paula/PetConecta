import { useState } from 'react'
import { formatarData } from '../../utils/data'

const botaoBase = 'rounded-md px-2 py-1 text-xs font-extrabold transition-colors'

export default function VacinaItem({ vacina, onRemover, ocupado }) {
  const [confirmando, setConfirmando] = useState(false)

  return (
    <li className="flex items-center justify-between gap-3 rounded-md border border-gray-100 bg-gray-50 p-2">
      <span className="text-sm font-bold text-gray-700">
        {vacina.nomeVacina}
        {vacina.dataVacina && (
          <span className="text-brand-blue"> · {formatarData(vacina.dataVacina)}</span>
        )}
      </span>

      {confirmando ? (
        <span className="flex shrink-0 items-center gap-2">
          <span className="text-xs font-bold text-red-600">Remover?</span>
          <button
            type="button"
            onClick={() => onRemover(vacina.idVacina)}
            disabled={ocupado}
            className={`${botaoBase} bg-red-500 text-white hover:bg-red-600 disabled:opacity-60`}
          >
            Sim
          </button>
          <button
            type="button"
            onClick={() => setConfirmando(false)}
            disabled={ocupado}
            className={`${botaoBase} border border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white disabled:opacity-60`}
          >
            Não
          </button>
        </span>
      ) : (
        <button
          type="button"
          onClick={() => setConfirmando(true)}
          disabled={ocupado}
          className={`${botaoBase} border border-brand-border text-gray-600 hover:border-red-400 hover:text-red-600 disabled:opacity-60`}
        >
          Remover
        </button>
      )}
    </li>
  )
}

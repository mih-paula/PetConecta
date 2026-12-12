import { useState } from 'react'
import Campo from '../Campo'
import { dataDeHoje } from '../../utils/data'

const inputClasses =
  'w-full rounded-lg border-2 border-brand-border bg-white p-2.5 font-semibold text-brand-blue outline-none focus:border-brand-orange'

export default function ObitoForm({ onConfirmar, salvando, erroServidor }) {
  const [causaMorte, setCausaMorte] = useState('')
  const [dataObito, setDataObito] = useState(dataDeHoje)
  const [erroLocal, setErroLocal] = useState('')

  function onSubmit(event) {
    event.preventDefault()
    setErroLocal('')

    if (!causaMorte.trim()) {
      setErroLocal('Informe a causa da morte.')
      return
    }
    if (!dataObito) {
      setErroLocal('Informe a data do óbito.')
      return
    }
    if (dataObito > dataDeHoje()) {
      setErroLocal('A data do óbito não pode ser futura.')
      return
    }

    onConfirmar({ causaMorte: causaMorte.trim(), dataObito })
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Campo label="Causa da morte" htmlFor="obito-causa">
        <input
          id="obito-causa"
          type="text"
          value={causaMorte}
          onChange={(event) => setCausaMorte(event.target.value)}
          className={inputClasses}
          placeholder="Ex: Insuficiência renal"
          required
        />
      </Campo>

      <Campo label="Data do óbito" htmlFor="obito-data">
        <input
          id="obito-data"
          type="date"
          value={dataObito}
          onChange={(event) => setDataObito(event.target.value)}
          className={inputClasses}
          required
        />
      </Campo>

      {(erroLocal || erroServidor) && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-brand-red">
          {erroLocal || erroServidor}
        </p>
      )}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={salvando}
          className="rounded-xl bg-brand-orange px-6 py-2 font-extrabold text-white shadow-md transition-colors hover:bg-brand-hoverorange disabled:cursor-not-allowed disabled:opacity-60"
        >
          {salvando ? 'Arquivando...' : 'Arquivar por óbito'}
        </button>
      </div>
    </form>
  )
}

import { useState } from 'react'
import Campo from '../Campo'

const inputClasses =
  'w-full rounded-lg border-2 border-brand-border bg-white p-2.5 font-semibold text-brand-blue outline-none focus:border-brand-orange'

export default function VacinaForm({ onAdicionar, salvando }) {
  const [nomeVacina, setNomeVacina] = useState('')
  const [dataVacina, setDataVacina] = useState('')
  const [erro, setErro] = useState('')

  async function onSubmit(event) {
    event.preventDefault()
    setErro('')

    if (!nomeVacina.trim()) {
      setErro('Informe o nome da vacina.')
      return
    }
    if (nomeVacina.trim().length > 100) {
      setErro('O nome da vacina deve ter no máximo 100 caracteres.')
      return
    }

    const ok = await onAdicionar({
      nomeVacina: nomeVacina.trim(),
      dataVacina: dataVacina ? dataVacina : null,
    })
    if (ok) {
      setNomeVacina('')
      setDataVacina('')
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <Campo label="Nome da vacina" htmlFor="vacina-nome">
          <input
            id="vacina-nome"
            type="text"
            maxLength={100}
            value={nomeVacina}
            onChange={(event) => setNomeVacina(event.target.value)}
            className={inputClasses}
            placeholder="Ex: Antirrábica"
            required
          />
        </Campo>

        <Campo label="Data (opcional)" htmlFor="vacina-data">
          <input
            id="vacina-data"
            type="date"
            value={dataVacina}
            onChange={(event) => setDataVacina(event.target.value)}
            className={inputClasses}
          />
        </Campo>
      </div>

      {erro && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-brand-red">
          {erro}
        </p>
      )}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={salvando}
          className="rounded-lg border-2 border-brand-blue px-4 py-2 text-sm font-extrabold text-brand-blue transition-colors hover:bg-brand-blue hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {salvando ? 'Adicionando...' : '+ Adicionar vacina'}
        </button>
      </div>
    </form>
  )
}

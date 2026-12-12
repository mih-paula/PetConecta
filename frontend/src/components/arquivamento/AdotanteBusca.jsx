import { useCallback, useEffect, useState } from 'react'
import { Search } from 'lucide-react'
import { listar } from '../../api/adotantes'
import { ApiError } from '../../api/client'

const TAMANHO = 5
const inputClasses =
  'w-full rounded-lg border-2 border-brand-border bg-white p-2.5 font-semibold text-brand-blue outline-none focus:border-brand-orange'

export default function AdotanteBusca({ selecionadoId, onSelecionar }) {
  const [nome, setNome] = useState('')
  const [termo, setTermo] = useState('')
  const [page, setPage] = useState(0)
  const [dados, setDados] = useState(null)
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')

  const carregar = useCallback(async () => {
    setCarregando(true)
    setErro('')
    try {
      const resultado = await listar({ nome: termo, page, size: TAMANHO })
      setDados(resultado)
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) return
      setErro(e.message || 'Não foi possível buscar adotantes.')
    } finally {
      setCarregando(false)
    }
  }, [termo, page])

  useEffect(() => {
    carregar()
  }, [carregar])

  function buscar(event) {
    event.preventDefault()
    setPage(0)
    setTermo(nome.trim())
  }

  const resultados = dados?.content ?? []
  const paginaAtual = dados?.number ?? 0
  const totalPages = dados?.totalPages ?? 0

  return (
    <div className="space-y-3">
      <form onSubmit={buscar} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-5 w-5 text-brand-blue/50" />
          <input
            type="text"
            value={nome}
            onChange={(event) => setNome(event.target.value)}
            className={`${inputClasses} pl-10`}
            placeholder="Buscar adotante por nome..."
          />
        </div>
        <button
          type="submit"
          className="rounded-lg border-2 border-brand-blue px-4 py-2 font-extrabold text-brand-blue transition-colors hover:bg-brand-blue hover:text-white"
        >
          Buscar
        </button>
      </form>

      {carregando && <p className="text-sm font-bold text-gray-500">Carregando...</p>}
      {!carregando && erro && <p className="text-sm font-bold text-brand-red">{erro}</p>}
      {!carregando && !erro && resultados.length === 0 && (
        <p className="text-sm font-bold text-gray-500">Nenhum adotante encontrado.</p>
      )}

      {!carregando && !erro && resultados.length > 0 && (
        <ul className="space-y-2">
          {resultados.map((adotante) => {
            const selecionado = adotante.id === selecionadoId
            return (
              <li key={adotante.id}>
                <button
                  type="button"
                  onClick={() => onSelecionar(adotante)}
                  className={`w-full rounded-xl border-2 p-3 text-left transition-colors ${
                    selecionado
                      ? 'border-brand-orange bg-brand-lightorange'
                      : 'border-brand-border bg-white hover:border-brand-orange'
                  }`}
                >
                  <span className="block font-extrabold text-brand-blue">
                    {adotante.nomeCompleto}
                  </span>
                  <span className="block text-xs font-bold text-gray-500">
                    {[adotante.telefone, adotante.cidade, adotante.uf].filter(Boolean).join(' · ')}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setPage((valor) => Math.max(0, valor - 1))}
            disabled={paginaAtual <= 0}
            className="rounded-lg border-2 border-brand-blue px-3 py-1 text-sm font-extrabold text-brand-blue transition-colors hover:bg-brand-blue hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            Anterior
          </button>
          <span className="text-sm font-bold text-brand-blue">
            Página {paginaAtual + 1} de {totalPages}
          </span>
          <button
            type="button"
            onClick={() => setPage((valor) => valor + 1)}
            disabled={paginaAtual >= totalPages - 1}
            className="rounded-lg border-2 border-brand-blue px-3 py-1 text-sm font-extrabold text-brand-blue transition-colors hover:bg-brand-blue hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            Próxima
          </button>
        </div>
      )}
    </div>
  )
}

import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { CloudRain, Heart, PawPrint } from 'lucide-react'
import { listar } from '../api/arquivamentos'
import { ApiError } from '../api/client'

const TAMANHO_PAGINA = 9

function CartaoArquivamento({ item, onAbrir }) {
  const ehAdocao = item.tipoArquivamento === 'ADOCAO'
  const detalhes = [item.tipoAnimal, item.racaEspecie].filter(Boolean).join(' · ')

  return (
    <button
      type="button"
      onClick={() => onAbrir(item.idAnimal)}
      className="relative w-full rounded-2xl border border-brand-border bg-brand-cream p-5 text-left shadow-lg transition-all hover:shadow-xl"
    >
      <div
        className={`absolute right-4 top-4 rounded-full p-2 text-white shadow-sm ${
          ehAdocao ? 'bg-green-500' : 'bg-gray-500'
        }`}
      >
        {ehAdocao ? (
          <Heart className="h-4 w-4 fill-current" />
        ) : (
          <CloudRain className="h-4 w-4" />
        )}
      </div>

      <div className="mb-4 flex items-center gap-4">
        <div className={`rounded-xl p-2 text-white ${ehAdocao ? 'bg-brand-blue' : 'bg-gray-400'}`}>
          <PawPrint className="h-6 w-6" />
        </div>
        <div>
          <h3 className={`text-xl font-extrabold ${ehAdocao ? 'text-brand-blue' : 'text-gray-700'}`}>
            {item.nome}
          </h3>
          <p className="text-sm font-bold text-gray-500">{detalhes}</p>
        </div>
      </div>

      <span
        className={`mb-3 inline-block rounded-md px-3 py-1 text-xs font-extrabold ${
          ehAdocao ? 'bg-green-200 text-green-800' : 'bg-gray-300 text-gray-700'
        }`}
      >
        Arquivado por {ehAdocao ? 'Adoção' : 'Óbito'}
      </span>

      <p className="text-sm font-bold text-gray-600">{item.resumo}</p>
    </button>
  )
}

export default function Arquivamentos() {
  const navigate = useNavigate()
  const location = useLocation()

  const [tipo, setTipo] = useState('ADOCAO')
  const [page, setPage] = useState(0)
  const [dados, setDados] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [mensagem, setMensagem] = useState('')

  useEffect(() => {
    if (location.state?.mensagem) {
      setMensagem(location.state.mensagem)
      navigate('/arquivamentos', { replace: true })
    }
  }, [location.state, navigate])

  useEffect(() => {
    let ativo = true
    setCarregando(true)
    setErro('')

    listar({ tipo, page, size: TAMANHO_PAGINA })
      .then((resultado) => {
        if (ativo) setDados(resultado)
      })
      .catch((e) => {
        if (!ativo) return
        setDados(null)
        setErro(
          e instanceof ApiError && e.status === 401
            ? ''
            : e.message || 'Não foi possível carregar os arquivamentos.',
        )
      })
      .finally(() => {
        if (ativo) setCarregando(false)
      })

    return () => {
      ativo = false
    }
  }, [tipo, page])

  const itens = dados?.content ?? []
  const paginaAtual = dados?.number ?? 0
  const totalPages = dados?.totalPages ?? 0

  function mudarTipo(novoTipo) {
    setTipo(novoTipo)
    setPage(0)
  }

  return (
    <section className="mx-auto max-w-6xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-extrabold text-white">Arquivamentos</h1>
        <div className="flex gap-2 rounded-xl border border-brand-border bg-brand-cream p-1">
          <button
            type="button"
            onClick={() => mudarTipo('ADOCAO')}
            className={`rounded-lg px-6 py-2 font-extrabold transition-all ${
              tipo === 'ADOCAO'
                ? 'bg-brand-orange text-white shadow-md'
                : 'text-brand-blue hover:bg-brand-lightorange'
            }`}
          >
            Adoções
          </button>
          <button
            type="button"
            onClick={() => mudarTipo('OBITO')}
            className={`rounded-lg px-6 py-2 font-extrabold transition-all ${
              tipo === 'OBITO'
                ? 'bg-gray-500 text-white shadow-md'
                : 'text-brand-blue hover:bg-brand-lightorange'
            }`}
          >
            Óbitos
          </button>
        </div>
      </div>

      {mensagem && (
        <p
          role="status"
          className="mb-4 rounded-lg bg-green-50 px-4 py-3 text-sm font-bold text-green-700"
        >
          {mensagem}
        </p>
      )}

      {carregando && <p className="font-bold text-white">Carregando...</p>}

      {!carregando && erro && (
        <div className="rounded-2xl border border-brand-border bg-brand-cream p-6 text-center font-bold text-brand-red">
          {erro}
        </div>
      )}

      {!carregando && !erro && itens.length === 0 && (
        <div className="rounded-2xl border border-brand-border bg-brand-cream p-6 text-center font-bold text-gray-600">
          Nenhum arquivamento encontrado.
        </div>
      )}

      {!carregando && !erro && itens.length > 0 && (
        <>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {itens.map((item) => (
              <CartaoArquivamento
                key={item.idAnimal}
                item={item}
                onAbrir={(id) => navigate(`/arquivamentos/${id}`)}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setPage((valor) => Math.max(0, valor - 1))}
                disabled={paginaAtual <= 0}
                className="rounded-lg border-2 border-brand-cream px-4 py-2 font-bold text-brand-cream transition-colors hover:bg-brand-cream hover:text-brand-blue disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-brand-cream"
              >
                Anterior
              </button>
              <span className="font-bold text-white">
                Página {paginaAtual + 1} de {totalPages}
              </span>
              <button
                type="button"
                onClick={() => setPage((valor) => valor + 1)}
                disabled={paginaAtual >= totalPages - 1}
                className="rounded-lg border-2 border-brand-cream px-4 py-2 font-bold text-brand-cream transition-colors hover:bg-brand-cream hover:text-brand-blue disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-brand-cream"
              >
                Próxima
              </button>
            </div>
          )}
        </>
      )}
    </section>
  )
}

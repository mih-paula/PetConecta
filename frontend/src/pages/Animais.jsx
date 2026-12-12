import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { PawPrint, Search } from 'lucide-react'
import { buscarPorId, listar } from '../api/animais'
import { ApiError } from '../api/client'

const TIPOS = ['CANINO', 'FELINO', 'AVE']
const TAMANHO_PAGINA = 9

function rotuloSexo(sexo) {
  return sexo ? 'FEMEA' : 'MACHO'
}

function CartaoAnimal({ animal }) {
  const detalhes = [animal.tipo, animal.racaEspecie, rotuloSexo(animal.sexo)].filter(Boolean)

  return (
    <div className="rounded-2xl border border-brand-border bg-brand-cream p-5 shadow-lg transition-shadow hover:shadow-xl">
      <div className="mb-4 flex items-center gap-4">
        <div className="rounded-xl bg-brand-blue p-2 text-white">
          <PawPrint className="h-6 w-6" />
        </div>
        <div>
          <h3 className="text-xl font-extrabold text-brand-blue">{animal.nome}</h3>
          <p className="text-sm font-bold text-gray-500">{detalhes.join(' · ')}</p>
          <p className="text-xs font-bold text-gray-400">Cód. {animal.id}</p>
        </div>
      </div>

      {animal.disponivelAdocao ? (
        <p className="mb-4 inline-block rounded-md bg-green-200 px-3 py-1.5 text-xs font-extrabold text-green-800">
          Disponível
        </p>
      ) : (
        <p className="mb-4 inline-block rounded-md bg-gray-200 px-3 py-1.5 text-xs font-extrabold text-gray-600">
          Indisponível
        </p>
      )}

      <div className="flex gap-2 border-t border-brand-border pt-4">
        <Link
          to={`/animais/${animal.id}`}
          className="flex-1 rounded-lg border-2 border-brand-blue bg-white py-2 text-center text-sm font-extrabold text-brand-blue transition-colors hover:bg-brand-blue hover:text-white"
        >
          Ver detalhes
        </Link>
        <Link
          to={`/animais/${animal.id}/historico`}
          className="flex-1 rounded-lg border-2 border-brand-blue bg-white py-2 text-center text-sm font-extrabold text-brand-blue transition-colors hover:bg-brand-blue hover:text-white"
        >
          Histórico
        </Link>
      </div>
    </div>
  )
}

export default function Animais() {
  const [busca, setBusca] = useState('')
  const [consulta, setConsulta] = useState({ modo: 'nome', nome: '' })
  const [tipo, setTipo] = useState('')
  const [page, setPage] = useState(0)
  const [dados, setDados] = useState(null)
  const [animalCodigo, setAnimalCodigo] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [erroCodigo, setErroCodigo] = useState('')

  const location = useLocation()
  const navigate = useNavigate()
  const [mensagem, setMensagem] = useState('')

  useEffect(() => {
    if (location.state?.mensagem) {
      setMensagem(location.state.mensagem)
      navigate('/animais', { replace: true })
    }
  }, [location.state, navigate])

  useEffect(() => {
    const timer = setTimeout(() => {
      const texto = busca.trim()
      if (texto !== '' && /^\d+$/.test(texto)) {
        setConsulta({ modo: 'codigo', codigo: texto })
      } else {
        setConsulta({ modo: 'nome', nome: texto })
      }
      setPage(0)
    }, 400)
    return () => clearTimeout(timer)
  }, [busca])

  useEffect(() => {
    let ativo = true
    setCarregando(true)
    setErro('')
    setErroCodigo('')

    const requisicao =
      consulta.modo === 'codigo'
        ? buscarPorId(consulta.codigo)
        : listar({ nome: consulta.nome, tipo, page, size: TAMANHO_PAGINA })

    requisicao
      .then((resultado) => {
        if (!ativo) return
        if (consulta.modo === 'codigo') {
          setAnimalCodigo(resultado)
          setDados(null)
        } else {
          setDados(resultado)
          setAnimalCodigo(null)
        }
      })
      .catch((e) => {
        if (!ativo) return
        if (e instanceof ApiError && e.status === 401) return
        setDados(null)
        setAnimalCodigo(null)
        if (consulta.modo === 'codigo') {
          setErroCodigo(`Animal com código ${consulta.codigo} não encontrado.`)
        } else {
          setErro(e.message || 'Não foi possível carregar os animais.')
        }
      })
      .finally(() => {
        if (ativo) setCarregando(false)
      })

    return () => {
      ativo = false
    }
  }, [consulta, tipo, page])

  const animais = dados?.content ?? []
  const paginaAtual = dados?.number ?? 0
  const totalPages = dados?.totalPages ?? 0
  const modoCodigo = consulta.modo === 'codigo'
  const temBusca = busca.trim() !== ''

  function aoMudarTipo(event) {
    setTipo(event.target.value)
    setPage(0)
  }

  function limparBusca() {
    setBusca('')
    setErroCodigo('')
  }

  return (
    <section className="mx-auto max-w-6xl">
      {mensagem && (
        <p
          role="status"
          className="mb-4 rounded-lg bg-green-50 px-4 py-3 text-sm font-bold text-green-700"
        >
          {mensagem}
        </p>
      )}

      <div className="mb-6 flex flex-wrap items-center gap-3 rounded-2xl border border-brand-border bg-brand-cream p-4 shadow-md">
        <div className="relative min-w-[220px] flex-1">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-blue/50" />
          <input
            type="text"
            value={busca}
            onChange={(event) => setBusca(event.target.value)}
            aria-label="Pesquisar por nome ou código"
            className="w-full rounded-xl border-2 border-brand-border bg-white py-2 pl-10 pr-4 text-sm font-semibold text-brand-blue outline-none focus:border-brand-orange"
            placeholder="Pesquisar por nome ou código..."
          />
        </div>

        <select
          value={tipo}
          onChange={aoMudarTipo}
          aria-label="Filtrar por tipo"
          className="cursor-pointer rounded-xl border-2 border-brand-border bg-white px-3 py-2 text-sm font-bold text-brand-blue outline-none focus:border-brand-orange"
        >
          <option value="">Tipo: todos</option>
          {TIPOS.map((valor) => (
            <option key={valor} value={valor}>
              {valor}
            </option>
          ))}
        </select>
      </div>

      <p className="mb-4 ml-2 text-lg font-extrabold text-white">Animais Ativos</p>

      {carregando && <p className="font-bold text-white">Carregando...</p>}

      {!carregando && erro && (
        <div className="rounded-2xl border border-brand-border bg-brand-cream p-6 text-center font-bold text-brand-red">
          {erro}
        </div>
      )}

      {!carregando && modoCodigo && !animalCodigo && (
        <div className="rounded-2xl border border-brand-border bg-brand-cream p-6 text-center">
          <p className="font-bold text-gray-600">{erroCodigo}</p>
          {temBusca && (
            <button
              type="button"
              onClick={limparBusca}
              className="mt-3 rounded-lg border-2 border-brand-blue px-5 py-2 text-sm font-extrabold text-brand-blue transition-colors hover:bg-brand-blue hover:text-white"
            >
              Limpar busca
            </button>
          )}
        </div>
      )}

      {!carregando && modoCodigo && animalCodigo && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <CartaoAnimal animal={animalCodigo} />
        </div>
      )}

      {!carregando && !modoCodigo && !erro && animais.length === 0 && (
        <div className="rounded-2xl border border-brand-border bg-brand-cream p-6 text-center">
          <p className="font-bold text-gray-600">Nenhum animal encontrado.</p>
          {temBusca && (
            <button
              type="button"
              onClick={limparBusca}
              className="mt-3 rounded-lg border-2 border-brand-blue px-5 py-2 text-sm font-extrabold text-brand-blue transition-colors hover:bg-brand-blue hover:text-white"
            >
              Limpar busca
            </button>
          )}
        </div>
      )}

      {!carregando && !modoCodigo && !erro && animais.length > 0 && (
        <>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {animais.map((animal) => (
              <CartaoAnimal key={animal.id} animal={animal} />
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

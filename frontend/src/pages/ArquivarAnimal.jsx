import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, CloudRain, Heart } from 'lucide-react'
import { arquivarPorAdocao, arquivarPorObito, buscarPorId } from '../api/animais'
import { ApiError } from '../api/client'
import AdocaoForm from '../components/arquivamento/AdocaoForm'
import ObitoForm from '../components/arquivamento/ObitoForm'

export default function ArquivarAnimal() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [passo, setPasso] = useState('escolha')
  const [nomeAnimal, setNomeAnimal] = useState('')
  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState('')

  useEffect(() => {
    let ativo = true
    buscarPorId(id)
      .then((animal) => {
        if (ativo) setNomeAnimal(animal.nome)
      })
      .catch(() => {})
    return () => {
      ativo = false
    }
  }, [id])

  function voltarParaEscolha() {
    setPasso('escolha')
    setErro('')
  }

  async function confirmarAdocao(dados) {
    setSalvando(true)
    setErro('')
    try {
      await arquivarPorAdocao(id, dados)
      navigate('/animais', { replace: true, state: { mensagem: 'Animal arquivado por adoção.' } })
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) return
      setErro(e.message || 'Não foi possível arquivar o animal.')
    } finally {
      setSalvando(false)
    }
  }

  async function confirmarObito(dados) {
    setSalvando(true)
    setErro('')
    try {
      await arquivarPorObito(id, dados)
      navigate('/animais', { replace: true, state: { mensagem: 'Animal arquivado por óbito.' } })
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) return
      setErro(e.message || 'Não foi possível arquivar o animal.')
    } finally {
      setSalvando(false)
    }
  }

  const titulo = nomeAnimal ? `Arquivar ${nomeAnimal}` : 'Arquivar animal'

  return (
    <section className="mx-auto max-w-2xl">
      <Link
        to={`/animais/${id}`}
        className="mb-4 flex items-center gap-2 font-extrabold text-white transition-colors hover:text-brand-lightorange"
      >
        <ArrowLeft className="h-5 w-5" /> Cancelar
      </Link>

      <h1 className="mb-6 text-center text-3xl font-extrabold text-white">{titulo}</h1>

      {passo === 'escolha' && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <button
            type="button"
            onClick={() => setPasso('adocao')}
            className="group rounded-3xl border-4 border-transparent bg-brand-cream p-6 text-center shadow-xl transition-transform hover:-translate-y-1 hover:border-green-500"
          >
            <div className="mx-auto mb-4 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-500 transition-colors group-hover:bg-rose-500 group-hover:text-white">
              <Heart className="h-8 w-8 fill-current" />
            </div>
            <h2 className="text-xl font-extrabold text-brand-blue">Adoção</h2>
          </button>

          <button
            type="button"
            onClick={() => setPasso('obito')}
            className="group rounded-3xl border-4 border-transparent bg-brand-cream p-6 text-center shadow-xl transition-transform hover:-translate-y-1 hover:border-gray-500"
          >
            <div className="mx-auto mb-4 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-500 transition-colors group-hover:bg-slate-500 group-hover:text-white">
              <CloudRain className="h-8 w-8" />
            </div>
            <h2 className="text-xl font-extrabold text-brand-blue">Óbito</h2>
          </button>
        </div>
      )}

      {passo !== 'escolha' && (
        <div className="rounded-3xl border border-brand-border bg-brand-cream p-8 shadow-2xl">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-brand-blue">
              {passo === 'adocao' ? 'Adoção' : 'Óbito'}
            </h2>
            <button
              type="button"
              onClick={voltarParaEscolha}
              className="text-sm font-bold text-brand-orange transition-colors hover:text-brand-hoverorange"
            >
              Trocar
            </button>
          </div>

          {erro && (
            <p
              role="alert"
              className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-brand-red"
            >
              {erro}
            </p>
          )}

          {passo === 'adocao' ? (
            <AdocaoForm onConfirmar={confirmarAdocao} salvando={salvando} />
          ) : (
            <ObitoForm onConfirmar={confirmarObito} salvando={salvando} />
          )}
        </div>
      )}
    </section>
  )
}

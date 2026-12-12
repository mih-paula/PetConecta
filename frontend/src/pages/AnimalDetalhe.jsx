import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, PawPrint } from 'lucide-react'
import { buscarPorId } from '../api/animais'
import { ApiError } from '../api/client'
import ProntuarioSecao from '../components/prontuario/ProntuarioSecao'
import { useAuth } from '../context/AuthContext'
import { formatarData, formatarDataHora } from '../utils/data'

function rotuloSexo(sexo) {
  return sexo ? 'FEMEA' : 'MACHO'
}

function InfoBasica({ rotulo, valor }) {
  return (
    <div className="rounded-xl border border-brand-border bg-white p-3 shadow-sm">
      <span className="mb-1 block text-xs font-bold text-gray-500">{rotulo}</span>
      <span className="text-lg font-extrabold text-brand-blue">{valor}</span>
    </div>
  )
}

export default function AnimalDetalhe() {
  const { id } = useParams()
  const { usuario } = useAuth()
  const coordenador = usuario?.papel === 'COORDENADOR'

  const [animal, setAnimal] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)

  useEffect(() => {
    let ativo = true
    setCarregando(true)
    setErro(null)
    setAnimal(null)

    buscarPorId(id)
      .then((dados) => {
        if (ativo) setAnimal(dados)
      })
      .catch((e) => {
        if (!ativo) return
        if (e instanceof ApiError && e.status === 401) return
        setErro(e instanceof ApiError && e.status === 404 ? 'naoEncontrado' : 'servidor')
      })
      .finally(() => {
        if (ativo) setCarregando(false)
      })

    return () => {
      ativo = false
    }
  }, [id])

  const location = useLocation()
  const navigate = useNavigate()
  const [mensagem, setMensagem] = useState('')

  useEffect(() => {
    if (location.state?.mensagem) {
      setMensagem(location.state.mensagem)
      navigate(`/animais/${id}`, { replace: true })
    }
  }, [location.state, navigate, id])

  if (carregando) {
    return (
      <section className="mx-auto max-w-5xl">
        <p className="font-bold text-white">Carregando...</p>
      </section>
    )
  }

  if (erro) {
    return (
      <section className="mx-auto max-w-5xl">
        <Link
          to="/animais"
          className="mb-4 flex items-center gap-2 font-extrabold text-white transition-colors hover:text-brand-lightorange"
        >
          <ArrowLeft className="h-5 w-5" /> Voltar
        </Link>
        <div className="rounded-2xl border border-brand-border bg-brand-cream p-6 text-center">
          <p className="font-extrabold text-brand-red">
            {erro === 'naoEncontrado' ? 'Animal não encontrado.' : 'Erro no servidor.'}
          </p>
          <Link
            to="/animais"
            className="mt-4 inline-block rounded-lg border-2 border-brand-blue px-6 py-2 font-extrabold text-brand-blue transition-colors hover:bg-brand-blue hover:text-white"
          >
            Voltar
          </Link>
        </div>
      </section>
    )
  }

  if (!animal) return null

  const detalhes = [animal.tipo, animal.racaEspecie, rotuloSexo(animal.sexo)].filter(Boolean)

  return (
    <section className="mx-auto max-w-5xl">
      <Link
        to="/animais"
        className="mb-4 flex items-center gap-2 font-extrabold text-white transition-colors hover:text-brand-lightorange"
      >
        <ArrowLeft className="h-5 w-5" /> Voltar
      </Link>

      {mensagem && (
        <p
          role="status"
          className="mb-4 rounded-lg bg-amber-50 px-4 py-3 text-sm font-bold text-amber-800"
        >
          {mensagem}
        </p>
      )}

      <div className="rounded-3xl border border-brand-border bg-brand-cream p-8 shadow-2xl">
        {/* Cabeçalho */}
        <div className="mb-8 flex flex-wrap items-start justify-between gap-4 border-b border-brand-border pb-6">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-brand-blue p-4 text-white">
              <PawPrint className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-brand-blue">{animal.nome}</h1>
              <p className="text-lg font-bold text-gray-600">{detalhes.join(' · ')}</p>
              <p className="text-sm font-bold text-gray-400">Cód. {animal.id}</p>
            </div>
          </div>
          <div className="text-right">
            <span className="mb-2 block rounded-lg border border-green-300 bg-green-200 px-4 py-2 text-sm font-extrabold text-green-800 shadow-sm">
              Status: {animal.arquivado ? 'ARQUIVADO' : 'ATIVO'}
            </span>
            {animal.disponivelAdocao ? (
              <span className="block rounded-lg border border-brand-orange bg-brand-lightorange px-4 py-2 text-sm font-extrabold text-brand-blue shadow-sm">
                Disponível para adoção
              </span>
            ) : (
              <span className="block rounded-lg border border-gray-300 bg-gray-200 px-4 py-2 text-sm font-extrabold text-gray-600 shadow-sm">
                Indisponível para adoção
              </span>
            )}
          </div>
        </div>

        {/* Dados Básicos */}
        <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          <InfoBasica
            rotulo="Idade"
            valor={`${animal.idade} ${animal.idade === 1 ? 'ano' : 'anos'}`}
          />
          <InfoBasica rotulo="Peso" valor={`${animal.peso} kg`} />
          <InfoBasica rotulo="Data de Chegada" valor={formatarData(animal.dataChegada) || '—'} />
          <InfoBasica rotulo="Última Edição" valor={formatarDataHora(animal.ultimaEdicao) || '—'} />
        </div>

        <div className="mb-6">
          <ProntuarioSecao idAnimal={animal.id} />
        </div>

        {/* Rodapé de ações */}
        <div className="flex flex-wrap items-center gap-3 border-t border-brand-border pt-6">
          <Link
            to={`/animais/${animal.id}/historico`}
            className="rounded-xl border-2 border-brand-blue px-6 py-2 font-extrabold text-brand-blue transition-colors hover:bg-brand-blue hover:text-white"
          >
            Ver histórico
          </Link>
          <Link
            to={`/animais/${animal.id}/editar`}
            className="rounded-xl border-2 border-brand-blue px-6 py-2 font-extrabold text-brand-blue transition-colors hover:bg-brand-blue hover:text-white"
          >
            Editar
          </Link>
          {coordenador && (
            <Link
              to={`/animais/${animal.id}/arquivar`}
              className="rounded-xl bg-brand-orange px-6 py-2 font-extrabold text-white shadow-md transition-colors hover:bg-brand-hoverorange"
            >
              Arquivar animal
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}

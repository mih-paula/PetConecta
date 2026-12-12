import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, CloudRain, Heart } from 'lucide-react'
import { desarquivar, detalhar } from '../api/arquivamentos'
import { ApiError } from '../api/client'
import { formatarData } from '../utils/data'

function Linha({ rotulo, valor }) {
  if (valor === null || valor === undefined || valor === '') return null
  return (
    <p className="mb-1 text-sm font-bold">
      <span className="text-gray-500">{rotulo}:</span> {valor}
    </p>
  )
}

export default function ArquivamentoDetalhe() {
  const { idAnimal } = useParams()
  const navigate = useNavigate()

  const [dado, setDado] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [confirmando, setConfirmando] = useState(false)
  const [excluindo, setExcluindo] = useState(false)
  const [erroAcao, setErroAcao] = useState('')

  useEffect(() => {
    let ativo = true
    setCarregando(true)
    setErro('')
    setDado(null)

    detalhar(idAnimal)
      .then((resultado) => {
        if (ativo) setDado(resultado)
      })
      .catch((e) => {
        if (!ativo) return
        if (e instanceof ApiError && e.status === 401) return
        setErro(e.message || 'Não foi possível carregar o arquivamento.')
      })
      .finally(() => {
        if (ativo) setCarregando(false)
      })

    return () => {
      ativo = false
    }
  }, [idAnimal])

  async function confirmarDesarquivar() {
    setExcluindo(true)
    setErroAcao('')
    try {
      await desarquivar(idAnimal)
      navigate('/arquivamentos', {
        replace: true,
        state: { mensagem: 'Animal desarquivado com sucesso.' },
      })
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) return
      setErroAcao(e.message || 'Não foi possível desarquivar o animal.')
    } finally {
      setExcluindo(false)
    }
  }

  if (carregando) {
    return (
      <section className="mx-auto max-w-4xl">
        <p className="font-bold text-white">Carregando...</p>
      </section>
    )
  }

  if (erro) {
    return (
      <section className="mx-auto max-w-4xl">
        <Link
          to="/arquivamentos"
          className="mb-4 flex items-center gap-2 font-extrabold text-white transition-colors hover:text-brand-lightorange"
        >
          <ArrowLeft className="h-5 w-5" /> Voltar
        </Link>
        <div className="rounded-2xl border border-brand-border bg-brand-cream p-6 text-center font-bold text-brand-red">
          {erro}
        </div>
      </section>
    )
  }

  if (!dado) return null

  const ehAdocao = dado.tipoArquivamento === 'ADOCAO'

  const camposEndereco = [
    ['UF', dado.adotante?.uf],
    ['Cidade', dado.adotante?.cidade],
    ['Bairro', dado.adotante?.bairro],
    ['Rua', dado.adotante?.rua],
    ['Número', dado.adotante?.numCasa ? String(dado.adotante.numCasa) : ''],
  ].filter(([, valor]) => valor)

  return (
    <section className="mx-auto max-w-4xl">
      <Link
        to="/arquivamentos"
        className="mb-4 flex items-center gap-2 font-extrabold text-white transition-colors hover:text-brand-lightorange"
      >
        <ArrowLeft className="h-5 w-5" /> Voltar
      </Link>

      <div className="rounded-3xl border border-brand-border bg-brand-cream p-8 shadow-2xl">
        <div className="mb-6 flex items-center gap-4 border-b border-brand-border pb-4">
          <div
            className={`rounded-xl p-3 text-white shadow-md ${ehAdocao ? 'bg-green-500' : 'bg-gray-500'}`}
          >
            {ehAdocao ? <Heart className="h-6 w-6" /> : <CloudRain className="h-6 w-6" />}
          </div>
          <div>
            <h1
              className={`text-2xl font-extrabold ${ehAdocao ? 'text-brand-blue' : 'text-gray-700'}`}
            >
              {ehAdocao ? 'Detalhes da Adoção' : 'Detalhes do Óbito'}
            </h1>
            <p className={`text-sm font-extrabold ${ehAdocao ? 'text-green-600' : 'text-gray-500'}`}>
              Animal: {dado.nome}
            </p>
          </div>
        </div>

        {ehAdocao ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-brand-border bg-white p-5 shadow-sm">
              <h3 className="mb-3 border-b border-gray-100 pb-2 font-extrabold text-brand-blue">
                Adotante
              </h3>
              <Linha rotulo="Nome" valor={dado.adotante?.nomeCompleto} />
              <Linha rotulo="Telefone" valor={dado.adotante?.telefone} />

              {camposEndereco.length > 0 && (
                <>
                  <h4 className="mb-2 mt-4 text-sm font-extrabold text-brand-blue">Endereço</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm font-bold">
                    {camposEndereco.map(([rotulo, valor]) => (
                      <p key={rotulo} className={rotulo === 'Rua' ? 'col-span-2' : ''}>
                        <span className="text-gray-500">{rotulo}:</span> {valor}
                      </p>
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="rounded-xl border border-brand-border bg-white p-5 shadow-sm">
              <h3 className="mb-3 border-b border-gray-100 pb-2 font-extrabold text-brand-blue">
                Arquivamento
              </h3>
              <Linha rotulo="Tipo" valor="Adoção" />
              <Linha rotulo="Data da Adoção" valor={formatarData(dado.dataAdocao)} />
              <Linha rotulo="Data do Arquivamento" valor={formatarData(dado.dataArquivamento)} />
              <Linha rotulo="Arquivado por" valor={dado.arquivadoPorNome} />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-brand-border bg-white p-5 shadow-sm">
              <h3 className="mb-3 border-b border-gray-100 pb-2 font-extrabold text-gray-700">
                Dados do Animal
              </h3>
              <Linha
                rotulo="Tipo/Raça"
                valor={[dado.tipoAnimal, dado.racaEspecie].filter(Boolean).join(' / ')}
              />
            </div>

            <div className="rounded-xl border border-brand-border border-l-4 border-l-gray-500 bg-white p-5 shadow-sm">
              <h3 className="mb-3 border-b border-gray-100 pb-2 font-extrabold text-gray-700">
                Arquivamento Óbito
              </h3>
              <Linha rotulo="Causa da Morte" valor={dado.causaMorte} />
              <Linha rotulo="Data da Morte" valor={formatarData(dado.dataObito)} />
              <Linha rotulo="Data do Arquivamento" valor={formatarData(dado.dataArquivamento)} />
              <Linha rotulo="Arquivado por" valor={dado.arquivadoPorNome} />
            </div>
          </div>
        )}

        {erroAcao && (
          <p
            role="alert"
            className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-brand-red"
          >
            {erroAcao}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-brand-border pt-6">
          {confirmando ? (
            <>
              <span className="text-sm font-bold text-red-600">Desarquivar este animal?</span>
              <button
                type="button"
                onClick={confirmarDesarquivar}
                disabled={excluindo}
                className="rounded-xl bg-red-500 px-5 py-2 font-extrabold text-white transition-colors hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {excluindo ? 'Desarquivando...' : 'Sim, desarquivar'}
              </button>
              <button
                type="button"
                onClick={() => setConfirmando(false)}
                disabled={excluindo}
                className="rounded-xl border-2 border-brand-blue px-5 py-2 font-extrabold text-brand-blue transition-colors hover:bg-brand-blue hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
              >
                Cancelar
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                setConfirmando(true)
                setErroAcao('')
              }}
              className="rounded-xl bg-brand-orange px-6 py-2 font-extrabold text-white shadow-md transition-colors hover:bg-brand-hoverorange"
            >
              Desarquivar animal
            </button>
          )}
        </div>
      </div>
    </section>
  )
}

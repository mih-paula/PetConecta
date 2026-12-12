import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Plus } from 'lucide-react'
import { atualizar, criar, excluir, listarPorAnimal, tipos } from '../api/historicos'
import { buscarPorId } from '../api/animais'
import { ApiError } from '../api/client'
import HistoricoForm from '../components/historico/HistoricoForm'
import HistoricoItem from '../components/historico/HistoricoItem'
import { dataDeHoje } from '../utils/data'

function ordenarPorData(lista) {
  return [...lista].sort((a, b) => String(b.data).localeCompare(String(a.data)))
}

function valoresNovos() {
  return { tipo: '', descricao: '', data: dataDeHoje() }
}

export default function AnimalHistorico() {
  const { id } = useParams()

  const [historicos, setHistoricos] = useState([])
  const [tiposDisponiveis, setTiposDisponiveis] = useState([])
  const [nomeAnimal, setNomeAnimal] = useState('')
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  const [modo, setModo] = useState(null)
  const [valores, setValores] = useState(valoresNovos)
  const [registroEditando, setRegistroEditando] = useState(null)
  const [salvando, setSalvando] = useState(false)
  const [erroForm, setErroForm] = useState('')
  const [processando, setProcessando] = useState(false)
  const [erroAcao, setErroAcao] = useState('')

  const carregar = useCallback(async () => {
    setCarregando(true)
    setErro('')
    try {
      const [lista, listaTipos] = await Promise.all([listarPorAnimal(id), tipos()])
      setHistoricos(ordenarPorData(lista))
      if (lista.length > 0) setNomeAnimal(lista[0].nomeAnimal ?? '')
      setTiposDisponiveis(listaTipos)
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) return
      setErro(e.message || 'Não foi possível carregar o histórico.')
    } finally {
      setCarregando(false)
    }
  }, [id])

  useEffect(() => {
    carregar()
  }, [carregar])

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

  function abrirNovo() {
    setModo('novo')
    setRegistroEditando(null)
    setValores(valoresNovos())
    setErroForm('')
    setErroAcao('')
  }

  function abrirEdicao(registro) {
    setModo('editar')
    setRegistroEditando(registro)
    setValores({
      tipo: registro.tipo ?? '',
      descricao: registro.descricao ?? '',
      data: registro.data ?? '',
    })
    setErroForm('')
    setErroAcao('')
  }

  function fecharForm() {
    setModo(null)
    setRegistroEditando(null)
    setErroForm('')
  }

  function validar(valoresAtuais) {
    if (!valoresAtuais.tipo) return 'Selecione o tipo.'
    if (!valoresAtuais.data) return 'Informe a data.'
    if (valoresAtuais.descricao.length > 1000) {
      return 'A descrição deve ter no máximo 1000 caracteres.'
    }
    return ''
  }

  async function salvar(event) {
    event.preventDefault()

    const validacao = validar(valores)
    if (validacao) {
      setErroForm(validacao)
      return
    }

    const payload = {
      tipo: valores.tipo,
      data: valores.data,
      descricao: valores.descricao.trim() ? valores.descricao.trim() : null,
    }

    setSalvando(true)
    setErroForm('')
    try {
      if (modo === 'editar' && registroEditando) {
        await atualizar(registroEditando.idHistorico, payload)
      } else {
        await criar(id, payload)
      }
      fecharForm()
      await carregar()
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) return
      setErroForm(e.message || 'Não foi possível salvar o registro.')
    } finally {
      setSalvando(false)
    }
  }

  async function remover(idHistorico) {
    setProcessando(true)
    setErroAcao('')
    try {
      await excluir(idHistorico)
      await carregar()
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) return
      setErroAcao(e.message || 'Não foi possível excluir o registro.')
    } finally {
      setProcessando(false)
    }
  }

  const titulo = nomeAnimal ? `Histórico: ${nomeAnimal}` : 'Histórico'

  return (
    <section className="mx-auto max-w-3xl">
      <Link
        to={`/animais/${id}`}
        className="mb-4 flex items-center gap-2 font-extrabold text-white transition-colors hover:text-brand-lightorange"
      >
        <ArrowLeft className="h-5 w-5" /> Voltar
      </Link>

      <div className="rounded-3xl border border-brand-border bg-brand-cream p-8 shadow-2xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-extrabold text-brand-blue">{titulo}</h2>
          {!modo && (
            <button
              type="button"
              onClick={abrirNovo}
              className="flex items-center gap-2 rounded-xl bg-brand-orange px-4 py-2 font-extrabold text-white shadow-md transition-colors hover:bg-brand-hoverorange"
            >
              <Plus className="h-4 w-4" /> Novo registro
            </button>
          )}
        </div>

        {carregando && <p className="font-bold text-gray-600">Carregando...</p>}

        {!carregando && erro && (
          <div className="rounded-2xl border border-brand-border bg-white p-6 text-center font-bold text-brand-red">
            {erro}
          </div>
        )}

        {!carregando && !erro && modo && (
          <div className="mb-6">
            <HistoricoForm
              titulo={modo === 'editar' ? 'Editar registro' : 'Novo registro'}
              valores={valores}
              onChange={setValores}
              onSubmit={salvar}
              onCancelar={fecharForm}
              salvando={salvando}
              erro={erroForm}
              tipos={tiposDisponiveis}
              textoBotao={modo === 'editar' ? 'Salvar' : 'Adicionar'}
            />
          </div>
        )}

        {!carregando && !erro && erroAcao && (
          <p
            role="alert"
            className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-brand-red"
          >
            {erroAcao}
          </p>
        )}

        {!carregando && !erro && historicos.length === 0 && (
          <p className="font-bold text-gray-600">Nenhum registro de histórico ainda.</p>
        )}

        {!carregando && !erro && historicos.length > 0 && (
          <div className="relative ml-4 space-y-8 border-l-4 border-brand-orange pb-4">
            {historicos.map((registro) => (
              <HistoricoItem
                key={registro.idHistorico}
                registro={registro}
                onEditar={abrirEdicao}
                onExcluir={remover}
                ocupado={processando}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

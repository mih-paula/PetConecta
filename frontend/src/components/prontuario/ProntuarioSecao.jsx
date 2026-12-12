import { useCallback, useEffect, useState } from 'react'
import { Activity, Syringe } from 'lucide-react'
import {
  adicionarVacina,
  buscarPorAnimal,
  opcoes,
  removerVacina,
  salvar,
} from '../../api/prontuarios'
import { ApiError } from '../../api/client'
import {
  ESTADO_SAUDE_PADRAO,
  SITUACAO_CASTRADO_PADRAO,
  rotuloEstadoSaude,
  rotuloSituacaoCastrado,
} from '../../utils/prontuario'
import EstadoCastradoFields from './EstadoCastradoFields'
import VacinaForm from './VacinaForm'
import VacinaItem from './VacinaItem'

function valoresPadrao() {
  return { estadoSaude: ESTADO_SAUDE_PADRAO, situacaoCastrado: SITUACAO_CASTRADO_PADRAO }
}

export default function ProntuarioSecao({ idAnimal }) {
  const [prontuario, setProntuario] = useState(null)
  const [opcoesDisponiveis, setOpcoesDisponiveis] = useState(null)
  const [estado, setEstado] = useState('carregando')
  const [erroMensagem, setErroMensagem] = useState('')
  const [editando, setEditando] = useState(false)
  const [valores, setValores] = useState(valoresPadrao)
  const [salvando, setSalvando] = useState(false)
  const [erroAcao, setErroAcao] = useState('')

  const carregar = useCallback(async () => {
    setEstado('carregando')
    setErroAcao('')
    setErroMensagem('')

    try {
      setOpcoesDisponiveis(await opcoes())
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) return
    }

    try {
      const dados = await buscarPorAnimal(idAnimal)
      setProntuario(dados)
      setValores({
        estadoSaude: dados.estadoSaude ?? ESTADO_SAUDE_PADRAO,
        situacaoCastrado: dados.situacaoCastrado ?? SITUACAO_CASTRADO_PADRAO,
      })
      setEditando(false)
      setEstado('ok')
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) return
      if (e instanceof ApiError && e.status === 404) {
        setProntuario(null)
        setValores(valoresPadrao())
        setEditando(false)
        setEstado('sem')
      } else {
        setErroMensagem(e.message || 'Erro no servidor.')
        setEstado('erro')
      }
    }
  }, [idAnimal])

  useEffect(() => {
    carregar()
  }, [carregar])

  async function salvarProntuario(event) {
    event.preventDefault()
    setSalvando(true)
    setErroAcao('')
    try {
      await salvar(idAnimal, valores)
      await carregar()
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) return
      setErroAcao(e.message || 'Não foi possível salvar o prontuário.')
    } finally {
      setSalvando(false)
    }
  }

  async function adicionarNovaVacina(dados) {
    setSalvando(true)
    setErroAcao('')
    try {
      await adicionarVacina(prontuario.idProntuario, dados)
      await carregar()
      return true
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) return false
      setErroAcao(e.message || 'Não foi possível adicionar a vacina.')
      return false
    } finally {
      setSalvando(false)
    }
  }

  async function removerVacinaExistente(idVacina) {
    setSalvando(true)
    setErroAcao('')
    try {
      await removerVacina(prontuario.idProntuario, idVacina)
      await carregar()
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) return
      setErroAcao(e.message || 'Não foi possível remover a vacina.')
    } finally {
      setSalvando(false)
    }
  }

  return (
    <div className="rounded-2xl border border-brand-border bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between border-b border-gray-100 pb-2">
        <h3 className="flex items-center gap-2 font-extrabold text-brand-blue">
          <Activity className="h-4 w-4 text-brand-orange" /> Prontuário
        </h3>
        {estado === 'ok' && !editando && (
          <button
            type="button"
            onClick={() => {
              setValores({
                estadoSaude: prontuario.estadoSaude,
                situacaoCastrado: prontuario.situacaoCastrado,
              })
              setErroAcao('')
              setEditando(true)
            }}
            className="text-sm font-bold text-brand-orange transition-colors hover:text-brand-hoverorange"
          >
            Editar prontuário
          </button>
        )}
      </div>

      {estado === 'carregando' && <p className="font-bold text-gray-500">Carregando...</p>}

      {estado === 'erro' && (
        <div className="space-y-3">
          <p className="font-bold text-brand-red">{erroMensagem}</p>
          <button
            type="button"
            onClick={carregar}
            className="rounded-lg border-2 border-brand-blue px-4 py-2 text-sm font-extrabold text-brand-blue transition-colors hover:bg-brand-blue hover:text-white"
          >
            Tentar de novo
          </button>
        </div>
      )}

      {estado === 'sem' && !editando && (
        <div className="space-y-3">
          <p className="font-bold text-gray-600">Este animal ainda não tem prontuário.</p>
          <button
            type="button"
            onClick={() => {
              setValores(valoresPadrao())
              setErroAcao('')
              setEditando(true)
            }}
            className="rounded-lg border-2 border-brand-blue px-4 py-2 text-sm font-extrabold text-brand-blue transition-colors hover:bg-brand-blue hover:text-white"
          >
            Criar prontuário
          </button>
        </div>
      )}

      {(estado === 'ok' || estado === 'sem') && editando && (
        <form onSubmit={salvarProntuario} className="space-y-4">
          <EstadoCastradoFields
            valores={valores}
            onChange={setValores}
            opcoes={opcoesDisponiveis}
          />

          {erroAcao && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-brand-red"
            >
              {erroAcao}
            </p>
          )}

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setEditando(false)
                setErroAcao('')
              }}
              className="rounded-lg border-2 border-brand-blue px-4 py-2 text-sm font-extrabold text-brand-blue transition-colors hover:bg-brand-blue hover:text-white"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={salvando}
              className="rounded-lg bg-brand-orange px-4 py-2 text-sm font-extrabold text-white shadow-md transition-colors hover:bg-brand-hoverorange disabled:cursor-not-allowed disabled:opacity-60"
            >
              {salvando ? 'Salvando...' : 'Salvar prontuário'}
            </button>
          </div>
        </form>
      )}

      {estado === 'ok' && !editando && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
            <p className="text-sm font-bold">
              <span className="text-gray-500">Estado de saúde:</span>{' '}
              <span className="text-brand-blue">{rotuloEstadoSaude(prontuario.estadoSaude)}</span>
            </p>
            <p className="text-sm font-bold">
              <span className="text-gray-500">Castrado:</span>{' '}
              <span className="text-brand-blue">
                {rotuloSituacaoCastrado(prontuario.situacaoCastrado)}
              </span>
            </p>
          </div>

          <div>
            <h4 className="mb-2 flex items-center gap-2 text-sm font-extrabold text-brand-blue">
              <Syringe className="h-4 w-4 text-brand-orange" /> Vacinas
            </h4>

            {erroAcao && (
              <p
                role="alert"
                className="mb-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-brand-red"
              >
                {erroAcao}
              </p>
            )}

            {prontuario.vacinas?.length > 0 ? (
              <ul className="mb-3 space-y-2">
                {prontuario.vacinas.map((vacina) => (
                  <VacinaItem
                    key={vacina.idVacina}
                    vacina={vacina}
                    onRemover={removerVacinaExistente}
                    ocupado={salvando}
                  />
                ))}
              </ul>
            ) : (
              <p className="mb-3 text-sm font-bold text-gray-500">Nenhuma vacina registrada.</p>
            )}

            <VacinaForm onAdicionar={adicionarNovaVacina} salvando={salvando} />
          </div>
        </div>
      )}
    </div>
  )
}

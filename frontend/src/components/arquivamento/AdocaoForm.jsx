import { useState } from 'react'
import AdotanteBusca from './AdotanteBusca'
import AdotanteForm from './AdotanteForm'
import Campo from '../Campo'
import { criar } from '../../api/adotantes'
import { ApiError } from '../../api/client'
import { dataDeHoje } from '../../utils/data'
import {
  paraPayloadAdotante,
  validarAdotante,
  valoresAdotanteIniciais,
} from '../../utils/adotante'

const inputClasses =
  'w-full rounded-lg border-2 border-brand-border bg-white p-2.5 font-semibold text-brand-blue outline-none focus:border-brand-orange'

export default function AdocaoForm({ onConfirmar, salvando, erroServidor }) {
  const [modo, setModo] = useState('existente')
  const [adotanteSelecionado, setAdotanteSelecionado] = useState(null)
  const [novo, setNovo] = useState(valoresAdotanteIniciais)
  const [criando, setCriando] = useState(false)
  const [erroNovo, setErroNovo] = useState('')
  const [dataAdocao, setDataAdocao] = useState(dataDeHoje)
  const [erroLocal, setErroLocal] = useState('')

  async function cadastrarNovo(event) {
    event.preventDefault()
    setErroNovo('')

    const validacao = validarAdotante(novo)
    if (validacao) {
      setErroNovo(validacao)
      return
    }

    setCriando(true)
    try {
      const criado = await criar(paraPayloadAdotante(novo))
      setAdotanteSelecionado(criado)
      setNovo(valoresAdotanteIniciais())
      setModo('existente')
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) return
      setErroNovo(e.message || 'Não foi possível cadastrar o adotante.')
    } finally {
      setCriando(false)
    }
  }

  function confirmar() {
    setErroLocal('')
    if (!adotanteSelecionado) {
      setErroLocal('Selecione ou cadastre um adotante.')
      return
    }
    if (!dataAdocao) {
      setErroLocal('Informe a data da adoção.')
      return
    }
    if (dataAdocao > dataDeHoje()) {
      setErroLocal('A data da adoção não pode ser futura.')
      return
    }
    onConfirmar({ idAdotante: adotanteSelecionado.id, dataAdocao })
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setModo('existente')}
          className={`rounded-lg px-4 py-2 text-sm font-extrabold transition-colors ${
            modo === 'existente'
              ? 'bg-brand-orange text-white'
              : 'bg-brand-lightorange text-brand-blue hover:bg-brand-orange hover:text-white'
          }`}
        >
          Adotante existente
        </button>
        <button
          type="button"
          onClick={() => setModo('novo')}
          className={`rounded-lg px-4 py-2 text-sm font-extrabold transition-colors ${
            modo === 'novo'
              ? 'bg-brand-orange text-white'
              : 'bg-brand-lightorange text-brand-blue hover:bg-brand-orange hover:text-white'
          }`}
        >
          Novo adotante
        </button>
      </div>

      {adotanteSelecionado && (
        <p className="rounded-lg bg-green-50 px-3 py-2 text-sm font-bold text-green-700">
          Adotante selecionado: {adotanteSelecionado.nomeCompleto}
        </p>
      )}

      {modo === 'existente' ? (
        <AdotanteBusca
          selecionadoId={adotanteSelecionado?.id}
          onSelecionar={setAdotanteSelecionado}
        />
      ) : (
        <AdotanteForm
          valores={novo}
          onChange={setNovo}
          onSubmit={cadastrarNovo}
          salvando={criando}
          erro={erroNovo}
          textoBotao="Cadastrar e selecionar"
        />
      )}

      <Campo label="Data da adoção" htmlFor="adocao-data">
        <input
          id="adocao-data"
          type="date"
          value={dataAdocao}
          onChange={(event) => setDataAdocao(event.target.value)}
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
          type="button"
          onClick={confirmar}
          disabled={salvando}
          className="rounded-xl bg-brand-orange px-6 py-2 font-extrabold text-white shadow-md transition-colors hover:bg-brand-hoverorange disabled:cursor-not-allowed disabled:opacity-60"
        >
          {salvando ? 'Arquivando...' : 'Arquivar por adoção'}
        </button>
      </div>
    </div>
  )
}

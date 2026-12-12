import Campo from '../Campo'
import {
  ESTADOS_SAUDE,
  SITUACOES_CASTRADO,
  rotuloEstadoSaude,
  rotuloSituacaoCastrado,
} from '../../utils/prontuario'

const inputClasses =
  'w-full rounded-lg border-2 border-brand-border bg-white p-2.5 font-semibold text-brand-blue outline-none focus:border-brand-orange'

export default function EstadoCastradoFields({ valores, onChange, opcoes }) {
  const estados = opcoes?.estadosSaude ?? ESTADOS_SAUDE
  const situacoes = opcoes?.situacoesCastrado ?? SITUACOES_CASTRADO

  function atualizar(campo, valor) {
    onChange({ ...valores, [campo]: valor })
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <Campo label="Estado de saúde" htmlFor="prontuario-estado">
        <select
          id="prontuario-estado"
          value={valores.estadoSaude}
          onChange={(event) => atualizar('estadoSaude', event.target.value)}
          className={`${inputClasses} cursor-pointer`}
        >
          {estados.map((valor) => (
            <option key={valor} value={valor}>
              {rotuloEstadoSaude(valor)}
            </option>
          ))}
        </select>
      </Campo>

      <Campo label="Castrado" htmlFor="prontuario-castrado">
        <select
          id="prontuario-castrado"
          value={valores.situacaoCastrado}
          onChange={(event) => atualizar('situacaoCastrado', event.target.value)}
          className={`${inputClasses} cursor-pointer`}
        >
          {situacoes.map((valor) => (
            <option key={valor} value={valor}>
              {rotuloSituacaoCastrado(valor)}
            </option>
          ))}
        </select>
      </Campo>
    </div>
  )
}

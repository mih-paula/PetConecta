import Campo from '../Campo'
import { rotuloTipo } from '../../utils/historico'

const inputClasses =
  'w-full rounded-lg border-2 border-brand-border bg-white p-2.5 font-semibold text-brand-blue outline-none focus:border-brand-orange'

export default function HistoricoForm({
  titulo,
  valores,
  onChange,
  onSubmit,
  onCancelar,
  salvando,
  erro,
  tipos,
  textoBotao = 'Salvar',
}) {
  function atualizar(campo, valor) {
    onChange({ ...valores, [campo]: valor })
  }

  return (
    <div className="rounded-2xl border border-brand-border bg-white p-4 shadow-sm">
      <h3 className="mb-3 font-extrabold text-brand-blue">{titulo}</h3>

      <form onSubmit={onSubmit} className="space-y-3">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <Campo label="Tipo" htmlFor="historico-tipo">
            <select
              id="historico-tipo"
              value={valores.tipo}
              onChange={(event) => atualizar('tipo', event.target.value)}
              className={`${inputClasses} cursor-pointer`}
            >
              <option value="">Selecione</option>
              {tipos.map((tipo) => (
                <option key={tipo} value={tipo}>
                  {rotuloTipo(tipo)}
                </option>
              ))}
            </select>
          </Campo>

          <Campo label="Data" htmlFor="historico-data">
            <input
              id="historico-data"
              type="date"
              value={valores.data}
              onChange={(event) => atualizar('data', event.target.value)}
              className={inputClasses}
              required
            />
          </Campo>
        </div>

        <Campo label="Descrição (opcional)" htmlFor="historico-descricao">
          <textarea
            id="historico-descricao"
            rows={3}
            maxLength={1000}
            value={valores.descricao}
            onChange={(event) => atualizar('descricao', event.target.value)}
            className={inputClasses}
            placeholder="Até 1000 caracteres"
          />
        </Campo>

        {erro && (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-brand-red">
            {erro}
          </p>
        )}

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancelar}
            className="rounded-xl border-2 border-brand-blue px-4 py-2 text-sm font-extrabold text-brand-blue transition-colors hover:bg-brand-blue hover:text-white"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={salvando}
            className="rounded-xl bg-brand-orange px-4 py-2 text-sm font-extrabold text-white shadow-md transition-colors hover:bg-brand-hoverorange disabled:cursor-not-allowed disabled:opacity-60"
          >
            {salvando ? 'Salvando...' : textoBotao}
          </button>
        </div>
      </form>
    </div>
  )
}

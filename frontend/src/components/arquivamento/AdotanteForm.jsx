import Campo from '../Campo'

const inputClasses =
  'w-full rounded-lg border-2 border-brand-border bg-white p-2.5 font-semibold text-brand-blue outline-none focus:border-brand-orange'

export default function AdotanteForm({ valores, onChange, onSubmit, salvando, erro, textoBotao }) {
  function atualizar(campo, valor) {
    onChange({ ...valores, [campo]: valor })
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <p className="text-xs font-bold text-gray-500">
        Campos com <span className="text-brand-orange">*</span> são obrigatórios.
      </p>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Campo label="Nome completo *" htmlFor="adotante-nome">
          <input
            id="adotante-nome"
            type="text"
            value={valores.nomeCompleto}
            onChange={(event) => atualizar('nomeCompleto', event.target.value)}
            className={inputClasses}
            placeholder="Nome do adotante"
            required
          />
        </Campo>

        <Campo label="Telefone *" htmlFor="adotante-telefone">
          <input
            id="adotante-telefone"
            type="tel"
            value={valores.telefone}
            onChange={(event) => atualizar('telefone', event.target.value)}
            className={inputClasses}
            placeholder="(00) 00000-0000"
            required
          />
        </Campo>

        <Campo label="UF (opcional)" htmlFor="adotante-uf">
          <input
            id="adotante-uf"
            type="text"
            maxLength={2}
            value={valores.uf}
            onChange={(event) => atualizar('uf', event.target.value)}
            className={inputClasses}
            placeholder="PA"
          />
        </Campo>

        <Campo label="Cidade (opcional)" htmlFor="adotante-cidade">
          <input
            id="adotante-cidade"
            type="text"
            value={valores.cidade}
            onChange={(event) => atualizar('cidade', event.target.value)}
            className={inputClasses}
            placeholder="Cidade"
          />
        </Campo>

        <Campo label="Bairro (opcional)" htmlFor="adotante-bairro">
          <input
            id="adotante-bairro"
            type="text"
            value={valores.bairro}
            onChange={(event) => atualizar('bairro', event.target.value)}
            className={inputClasses}
            placeholder="Bairro"
          />
        </Campo>

        <Campo label="Rua (opcional)" htmlFor="adotante-rua">
          <input
            id="adotante-rua"
            type="text"
            value={valores.rua}
            onChange={(event) => atualizar('rua', event.target.value)}
            className={inputClasses}
            placeholder="Rua"
          />
        </Campo>

        <Campo label="Número (opcional)" htmlFor="adotante-numero">
          <input
            id="adotante-numero"
            type="text"
            inputMode="numeric"
            value={valores.numCasa}
            onChange={(event) => atualizar('numCasa', event.target.value.replace(/\D/g, ''))}
            className={inputClasses}
            placeholder="Ex.: 13"
          />
        </Campo>
      </div>

      {erro && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-brand-red">
          {erro}
        </p>
      )}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={salvando}
          className="rounded-xl bg-brand-orange px-6 py-2 font-extrabold text-white shadow-md transition-colors hover:bg-brand-hoverorange disabled:cursor-not-allowed disabled:opacity-60"
        >
          {salvando ? 'Cadastrando...' : textoBotao ?? 'Cadastrar e selecionar'}
        </button>
      </div>
    </form>
  )
}

import Campo from '../Campo'
import { SEXOS, TIPOS } from '../../utils/animal'

const inputClasses =
  'w-full rounded-lg border-2 border-brand-border bg-white p-2.5 font-semibold text-brand-blue outline-none focus:border-brand-orange'

export default function DadosBasicosFields({ valores, onChange }) {
  function atualizar(campo, valor) {
    onChange({ ...valores, [campo]: valor })
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <Campo label="Nome" htmlFor="nome">
          <input
            id="nome"
            type="text"
            value={valores.nome}
            onChange={(event) => atualizar('nome', event.target.value)}
            className={inputClasses}
            placeholder="Nome"
            required
          />
        </Campo>

        <Campo label="Tipo" htmlFor="tipo">
          <select
            id="tipo"
            value={valores.tipo}
            onChange={(event) => atualizar('tipo', event.target.value)}
            className={`${inputClasses} cursor-pointer`}
          >
            {TIPOS.map((tipo) => (
              <option key={tipo} value={tipo}>
                {tipo}
              </option>
            ))}
          </select>
        </Campo>

        <Campo label="Espécie/Raça" htmlFor="racaEspecie">
          <input
            id="racaEspecie"
            type="text"
            value={valores.racaEspecie}
            onChange={(event) => atualizar('racaEspecie', event.target.value)}
            className={inputClasses}
            placeholder="SRD"
          />
        </Campo>

        <Campo label="Sexo" htmlFor="sexo">
          <select
            id="sexo"
            value={valores.sexo}
            onChange={(event) => atualizar('sexo', event.target.value)}
            className={`${inputClasses} cursor-pointer`}
          >
            {SEXOS.map((sexo) => (
              <option key={sexo} value={sexo}>
                {sexo}
              </option>
            ))}
          </select>
        </Campo>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <Campo label="Idade (anos)" htmlFor="idade">
          <input
            id="idade"
            type="number"
            min="0"
            step="1"
            value={valores.idade}
            onChange={(event) => atualizar('idade', event.target.value)}
            className={inputClasses}
            placeholder="Ex: 3"
          />
        </Campo>

        <Campo label="Peso (kg)" htmlFor="peso">
          <input
            id="peso"
            type="text"
            inputMode="decimal"
            value={valores.peso}
            onChange={(event) => atualizar('peso', event.target.value)}
            className={inputClasses}
            placeholder="Ex: 12,5"
          />
        </Campo>

        <Campo label="Data de Chegada" htmlFor="dataChegada">
          <input
            id="dataChegada"
            type="date"
            value={valores.dataChegada}
            onChange={(event) => atualizar('dataChegada', event.target.value)}
            className={`${inputClasses} text-gray-500`}
          />
        </Campo>

        <Campo label="Disponível para adoção" htmlFor="disponivelAdocao">
          <select
            id="disponivelAdocao"
            value={valores.disponivelAdocao}
            onChange={(event) => atualizar('disponivelAdocao', event.target.value)}
            className={`${inputClasses} cursor-pointer`}
          >
            <option value="Sim">Sim</option>
            <option value="Não">Não</option>
          </select>
        </Campo>
      </div>
    </>
  )
}

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { UserPlus } from 'lucide-react'
import Campo from '../components/Campo'
import { registrar } from '../api/auth'
import { ApiError } from '../api/client'

const inputClasses =
  'w-full rounded-lg border-2 border-brand-border bg-white p-3 font-semibold text-brand-blue outline-none focus:border-brand-orange'

function valoresIniciais() {
  return { nome: '', email: '', senha: '' }
}

function validar(valores) {
  if (!valores.nome.trim()) return 'Informe o nome completo.'
  if (!valores.email.trim()) return 'Informe o e-mail.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valores.email.trim())) return 'Informe um e-mail válido.'
  if (valores.senha.length < 8) return 'A senha provisória deve ter no mínimo 8 caracteres.'
  return ''
}

export default function VoluntarioNovo() {
  const navigate = useNavigate()
  const [valores, setValores] = useState(valoresIniciais)
  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState('')
  const [sucesso, setSucesso] = useState(null)

  function atualizar(campo, valor) {
    setValores((atual) => ({ ...atual, [campo]: valor }))
  }

  async function onSubmit(event) {
    event.preventDefault()
    setErro('')
    setSucesso(null)

    const validacao = validar(valores)
    if (validacao) {
      setErro(validacao)
      return
    }

    setSalvando(true)
    try {
      const criado = await registrar({
        nome: valores.nome.trim(),
        email: valores.email.trim().toLowerCase(),
        senha: valores.senha,
      })
      setSucesso(criado)
      setValores(valoresIniciais())
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) return
      if (e instanceof ApiError && e.status === 409) {
        setErro(e.message || 'E-mail já cadastrado.')
        return
      }
      setErro(e.message || 'Não foi possível cadastrar o voluntário.')
    } finally {
      setSalvando(false)
    }
  }

  return (
    <section className="mx-auto max-w-4xl">
      <div className="rounded-3xl border border-brand-border bg-brand-cream p-8 shadow-2xl">
        <div className="mb-6 flex items-center gap-4 border-b border-brand-border pb-4">
          <div className="rounded-xl bg-brand-orange p-3 text-white shadow-md">
            <UserPlus className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-brand-blue">Cadastro de Voluntário</h1>
        </div>

        {sucesso && (
          <p
            role="status"
            className="mb-4 rounded-lg bg-green-50 px-3 py-2 text-sm font-bold text-green-700"
          >
            Voluntário <b>{sucesso.nome}</b> ({sucesso.email}) cadastrado com papel{' '}
            <b>{sucesso.papel}</b>.
          </p>
        )}

        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Campo label="Nome completo" htmlFor="voluntario-nome">
              <input
                id="voluntario-nome"
                type="text"
                value={valores.nome}
                onChange={(event) => atualizar('nome', event.target.value)}
                className={inputClasses}
                placeholder="Nome do voluntário"
                required
              />
            </Campo>

            <Campo label="E-mail (login)" htmlFor="voluntario-email">
              <input
                id="voluntario-email"
                type="email"
                value={valores.email}
                onChange={(event) => atualizar('email', event.target.value)}
                className={inputClasses}
                placeholder="voluntario@ong.org"
                required
              />
            </Campo>
          </div>

          <div className="max-w-md">
            <Campo label="Senha provisória" htmlFor="voluntario-senha">
              <input
                id="voluntario-senha"
                type="password"
                minLength={8}
                value={valores.senha}
                onChange={(event) => atualizar('senha', event.target.value)}
                className={inputClasses}
                placeholder="Mínimo 8 caracteres"
                required
              />
            </Campo>
          </div>

          {erro && (
            <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-brand-red">
              {erro}
            </p>
          )}

          <div className="flex justify-end gap-3 border-t border-brand-border pt-4">
            <button
              type="button"
              onClick={() => navigate('/animais')}
              className="rounded-xl border-2 border-brand-blue px-6 py-2 font-extrabold text-brand-blue transition-colors hover:bg-brand-blue hover:text-white"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={salvando}
              className="rounded-xl bg-brand-orange px-6 py-2 font-extrabold text-white shadow-md transition-colors hover:bg-brand-hoverorange disabled:cursor-not-allowed disabled:opacity-60"
            >
              {salvando ? 'Cadastrando...' : 'Cadastrar Voluntário'}
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

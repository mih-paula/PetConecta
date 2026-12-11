import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, PawPrint } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { ApiError } from '../api/client'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [mostrarSenha, setMostrarSenha] = useState(false)
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  const destino = location.state?.from?.pathname || '/animais'

  async function onSubmit(event) {
    event.preventDefault()
    setErro('')

    if (senha.length < 8) {
      setErro('A senha deve ter no mínimo 8 caracteres.')
      return
    }

    setCarregando(true)
    try {
      await login(email, senha)
      navigate(destino, { replace: true })
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) {
        setErro('E-mail ou senha incorretos.')
      } else {
        setErro(e.message || 'Não foi possível entrar.')
      }
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-brand-blue p-4 font-sans text-brand-blue">
      <PawPrint className="pointer-events-none fixed -bottom-20 -left-20 h-[500px] w-[500px] -rotate-12 text-white/5" />

      <div className="relative z-10 w-full max-w-md rounded-3xl border border-white/20 bg-brand-cream p-8 shadow-2xl">
        <div className="mb-8 flex items-center gap-4">
          <div className="rounded-xl bg-brand-orange p-3 text-white shadow-[0_0_20px_rgba(249,115,22,0.4)]">
            <PawPrint className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold leading-tight text-brand-blue">PetConecta</h1>
            <p className="text-sm font-bold text-gray-600">Gestão de animais da ONG</p>
          </div>
        </div>

        <form onSubmit={onSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="mb-1 ml-1 block text-sm font-bold text-brand-blue">
              E-mail
            </label>
            <input
              id="email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-xl border-2 border-brand-border bg-white px-4 py-3 font-semibold text-brand-blue outline-none transition-all focus:border-brand-orange"
              placeholder="seu@email.com"
              required
            />
          </div>

          <div>
            <label htmlFor="senha" className="mb-1 ml-1 block text-sm font-bold text-brand-blue">
              Senha
            </label>
            <div className="relative">
              <input
                id="senha"
                type={mostrarSenha ? 'text' : 'password'}
                autoComplete="current-password"
                minLength={8}
                value={senha}
                onChange={(event) => setSenha(event.target.value)}
                className="w-full rounded-xl border-2 border-brand-border bg-white py-3 pl-4 pr-12 font-semibold text-brand-blue outline-none transition-all focus:border-brand-orange"
                placeholder="Mínimo 8 caracteres"
                required
              />
              <button
                type="button"
                onClick={() => setMostrarSenha((valor) => !valor)}
                aria-label={mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'}
                className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-500 transition-colors hover:text-brand-orange"
              >
                {mostrarSenha ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {erro && (
            <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-brand-red">
              {erro}
            </p>
          )}

          <button
            type="submit"
            disabled={carregando}
            className="mt-4 w-full rounded-xl bg-brand-orange py-3 text-lg font-extrabold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-brand-hoverorange disabled:cursor-not-allowed disabled:opacity-60"
          >
            {carregando ? 'Entrando...' : 'Entrar'}
          </button>
        </form>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { ApiError } from '../api/client'

function CampoSenha({ id, label, value, onChange, minLength, placeholder }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 ml-1 block text-sm font-bold text-brand-blue">
        {label}
      </label>
      <input
        id={id}
        type="password"
        minLength={minLength}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border-2 border-brand-border bg-white px-4 py-3 font-semibold text-brand-blue outline-none transition-all focus:border-brand-orange"
        placeholder={placeholder}
        required
      />
    </div>
  )
}

export default function TrocarSenha() {
  const { alterarSenha } = useAuth()

  const [senhaAtual, setSenhaAtual] = useState('')
  const [novaSenha, setNovaSenha] = useState('')
  const [confirmacao, setConfirmacao] = useState('')
  const [erro, setErro] = useState('')
  const [sucesso, setSucesso] = useState('')
  const [carregando, setCarregando] = useState(false)

  async function onSubmit(event) {
    event.preventDefault()
    setErro('')
    setSucesso('')

    if (novaSenha.length < 8) {
      setErro('A nova senha deve ter no mínimo 8 caracteres.')
      return
    }
    if (novaSenha !== confirmacao) {
      setErro('A confirmação não coincide com a nova senha.')
      return
    }

    setCarregando(true)
    try {
      await alterarSenha(senhaAtual, novaSenha)
      setSucesso('Senha alterada com sucesso.')
      setSenhaAtual('')
      setNovaSenha('')
      setConfirmacao('')
    } catch (e) {
      if (e instanceof ApiError && e.status === 400) {
        setErro('Senha atual incorreta.')
      } else {
        setErro(e.message || 'Não foi possível alterar a senha.')
      }
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-brand-blue p-4 font-sans text-brand-blue">
      <div className="relative z-10 w-full max-w-md rounded-3xl border border-white/20 bg-brand-cream p-8 shadow-2xl">
        <div className="mb-6 text-center">
          <div className="mb-3 inline-flex rounded-full bg-brand-orange p-3 text-white shadow-lg">
            <Lock className="h-8 w-8" />
          </div>
          <h1 className="text-2xl font-extrabold text-brand-blue">Troca de Senha</h1>
          <p className="text-sm font-bold text-gray-600">Informe sua senha atual e a nova senha.</p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <CampoSenha
            id="senhaAtual"
            label="Senha Atual"
            value={senhaAtual}
            onChange={setSenhaAtual}
            placeholder="Sua senha atual"
          />
          <CampoSenha
            id="novaSenha"
            label="Nova Senha"
            value={novaSenha}
            onChange={setNovaSenha}
            minLength={8}
            placeholder="Mínimo 8 caracteres"
          />
          <CampoSenha
            id="confirmacao"
            label="Confirmar Nova Senha"
            value={confirmacao}
            onChange={setConfirmacao}
            minLength={8}
            placeholder="Repita a nova senha"
          />

          {erro && (
            <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-brand-red">
              {erro}
            </p>
          )}
          {sucesso && (
            <p role="status" className="rounded-lg bg-green-50 px-3 py-2 text-sm font-bold text-green-700">
              {sucesso}
            </p>
          )}

          <button
            type="submit"
            disabled={carregando}
            className="mt-4 w-full rounded-xl bg-brand-orange py-3 text-lg font-extrabold text-white shadow-lg transition-all hover:bg-brand-hoverorange disabled:cursor-not-allowed disabled:opacity-60"
          >
            {carregando ? 'Salvando...' : 'Salvar'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            to="/animais"
            className="text-sm font-bold text-brand-orange transition-colors hover:text-brand-hoverorange"
          >
            Voltar
          </Link>
        </div>
      </div>
    </div>
  )
}

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import * as authApi from '../api/auth'
import { clearCredentials, setCredentials, setUnauthorizedHandler } from '../api/client'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null)

  const logout = useCallback(() => {
    clearCredentials()
    setUsuario(null)
  }, [])

  useEffect(() => {
    setUnauthorizedHandler(() => {
      clearCredentials()
      setUsuario(null)
    })
    return () => setUnauthorizedHandler(null)
  }, [])

  const login = useCallback(async (email, senha) => {
    const emailNormalizado = email.trim().toLowerCase()
    const dados = await authApi.login(emailNormalizado, senha)
    setCredentials({ email: emailNormalizado, senha })
    setUsuario(dados)
    return dados
  }, [])

  const alterarSenha = useCallback(
    async (senhaAtual, novaSenha) => {
      await authApi.alterarSenha(senhaAtual, novaSenha)
      if (usuario?.email) {
        setCredentials({ email: usuario.email, senha: novaSenha })
      }
    },
    [usuario],
  )

  const value = useMemo(
    () => ({ usuario, autenticado: Boolean(usuario), login, logout, alterarSenha }),
    [usuario, login, logout, alterarSenha],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider')
  }
  return context
}

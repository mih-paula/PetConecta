import { api } from './client'

export function login(email, senha) {
  return api.get('/auth/me', {
    auth: { email, senha },
    skipAuthRedirect: true,
  })
}

export function alterarSenha(senhaAtual, novaSenha) {
  return api.patch('/auth/senha', { senhaAtual, novaSenha })
}

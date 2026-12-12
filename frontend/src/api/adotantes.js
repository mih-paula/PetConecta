import { api } from './client'

export function listar({ nome, page = 0, size = 5 } = {}) {
  const params = new URLSearchParams()
  if (nome) params.set('nome', nome)
  params.set('page', String(page))
  params.set('size', String(size))
  return api.get(`/adotantes?${params.toString()}`)
}

export function criar(dados) {
  return api.post('/adotantes', dados)
}

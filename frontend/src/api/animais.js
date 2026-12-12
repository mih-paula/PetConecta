import { api } from './client'

export function listar({ nome, tipo, page = 0, size = 9 } = {}) {
  const params = new URLSearchParams()
  if (nome) params.set('nome', nome)
  if (tipo) params.set('tipo', tipo)
  params.set('page', String(page))
  params.set('size', String(size))
  return api.get(`/animais?${params.toString()}`)
}

export function buscarPorId(id) {
  return api.get(`/animais/${id}`)
}

export function criar(dados) {
  return api.post('/animais', dados)
}

export function atualizar(id, dados) {
  return api.put(`/animais/${id}`, dados)
}

export function arquivarPorAdocao(id, dados) {
  return api.post(`/animais/${id}/arquivamento/adocao`, dados)
}

export function arquivarPorObito(id, dados) {
  return api.post(`/animais/${id}/arquivamento/obito`, dados)
}

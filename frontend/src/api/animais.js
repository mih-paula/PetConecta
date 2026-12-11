import { api } from './client'

export function listar({ tipo, page = 0, size = 9 } = {}) {
  const params = new URLSearchParams()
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

import { api } from './client'

export function listar({ tipo, page = 0, size = 9 } = {}) {
  const params = new URLSearchParams()
  if (tipo) params.set('tipo', tipo)
  params.set('page', String(page))
  params.set('size', String(size))
  return api.get(`/arquivamentos?${params.toString()}`)
}

export function detalhar(idAnimal) {
  return api.get(`/animais/${idAnimal}/arquivamento`)
}

export function desarquivar(idAnimal) {
  return api.delete(`/animais/${idAnimal}/arquivamento`)
}

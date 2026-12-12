import { api } from './client'

export function tipos() {
  return api.get('/historicos/tipos')
}

export function listarPorAnimal(idAnimal) {
  return api.get(`/historicos/animal/${idAnimal}`)
}

export function buscar(id) {
  return api.get(`/historicos/${id}`)
}

export function criar(idAnimal, dados) {
  return api.post(`/historicos/animal/${idAnimal}`, dados)
}

export function atualizar(id, dados) {
  return api.put(`/historicos/${id}`, dados)
}

export function excluir(id) {
  return api.delete(`/historicos/${id}`)
}

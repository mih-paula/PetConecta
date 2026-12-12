import { api } from './client'

export function opcoes() {
  return api.get('/prontuarios/opcoes')
}

export function buscarPorAnimal(idAnimal) {
  return api.get(`/prontuarios/animal/${idAnimal}`)
}

export function salvar(idAnimal, dados) {
  return api.post(`/prontuarios/animal/${idAnimal}`, dados)
}

export function adicionarVacina(idProntuario, dados) {
  return api.post(`/prontuarios/${idProntuario}/vacinas`, dados)
}

export function removerVacina(idProntuario, idVacina) {
  return api.delete(`/prontuarios/${idProntuario}/vacinas/${idVacina}`)
}

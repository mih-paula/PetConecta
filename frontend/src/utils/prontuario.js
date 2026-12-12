export const ESTADOS_SAUDE = ['DOENTE', 'SAUDAVEL', 'EM_TRATAMENTO', 'CRITICO']
export const SITUACOES_CASTRADO = ['SIM', 'NAO', 'NAO_SE_APLICA']

export const ESTADO_SAUDE_PADRAO = 'SAUDAVEL'
export const SITUACAO_CASTRADO_PADRAO = 'NAO_SE_APLICA'

const ROTULOS_ESTADO = {
  DOENTE: 'Doente',
  SAUDAVEL: 'Saudável',
  EM_TRATAMENTO: 'Em tratamento',
  CRITICO: 'Crítico',
}

const ROTULOS_CASTRADO = {
  SIM: 'Sim',
  NAO: 'Não',
  NAO_SE_APLICA: 'Não se aplica',
}

export function rotuloEstadoSaude(valor) {
  return ROTULOS_ESTADO[valor] ?? valor
}

export function rotuloSituacaoCastrado(valor) {
  return ROTULOS_CASTRADO[valor] ?? valor
}

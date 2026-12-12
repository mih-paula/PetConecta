export const ROTULOS_TIPO = {
  CONSULTA: 'Consulta',
  EXAME: 'Exame',
  ACIDENTE: 'Acidente',
  ATUALIZACAO_SAUDE: 'Atualização de saúde',
}

export function rotuloTipo(tipo) {
  return ROTULOS_TIPO[tipo] ?? tipo
}

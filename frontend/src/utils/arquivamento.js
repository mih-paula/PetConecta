export const ROTULOS_ARQUIVAMENTO = {
  ADOCAO: 'Adoção',
  OBITO: 'Óbito',
}

export function rotuloArquivamento(tipo) {
  return ROTULOS_ARQUIVAMENTO[tipo] ?? tipo
}

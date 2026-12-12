const LIMITES = {
  nomeCompleto: 100,
  telefone: 20,
  cidade: 100,
  bairro: 100,
  rua: 150,
}

export function valoresAdotanteIniciais() {
  return { nomeCompleto: '', telefone: '', uf: '', cidade: '', bairro: '', rua: '', numCasa: '' }
}

export function validarAdotante(valores) {
  if (!valores.nomeCompleto.trim()) return 'Informe o nome completo.'
  if (!valores.telefone.trim()) return 'Informe o telefone.'
  if (valores.uf.trim() && !/^[A-Za-z]{2}$/.test(valores.uf.trim())) {
    return 'A UF deve ter 2 letras (ex.: PA).'
  }
  if (valores.numCasa !== '' && !/^\d+$/.test(String(valores.numCasa).trim())) {
    return 'O número deve ser um inteiro maior ou igual a 0.'
  }
  if (valores.nomeCompleto.trim().length > LIMITES.nomeCompleto) return 'Nome muito longo (máx. 100).'
  if (valores.telefone.trim().length > LIMITES.telefone) return 'Telefone muito longo (máx. 20).'
  if (valores.cidade.trim().length > LIMITES.cidade) return 'Cidade muito longa (máx. 100).'
  if (valores.bairro.trim().length > LIMITES.bairro) return 'Bairro muito longo (máx. 100).'
  if (valores.rua.trim().length > LIMITES.rua) return 'Rua muito longa (máx. 150).'
  return ''
}

export function paraPayloadAdotante(valores) {
  const uf = valores.uf.trim()
  const cidade = valores.cidade.trim()
  const bairro = valores.bairro.trim()
  const rua = valores.rua.trim()

  return {
    nomeCompleto: valores.nomeCompleto.trim(),
    telefone: valores.telefone.trim(),
    uf: uf ? uf.toUpperCase() : null,
    cidade: cidade ? cidade : null,
    bairro: bairro ? bairro : null,
    rua: rua ? rua : null,
    numCasa: valores.numCasa === '' ? null : Number(valores.numCasa),
  }
}

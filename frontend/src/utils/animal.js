export const TIPOS = ['CANINO', 'FELINO', 'AVE']
export const SEXOS = ['MACHO', 'FEMEA']

export function valoresIniciais() {
  return {
    nome: '',
    tipo: 'CANINO',
    racaEspecie: '',
    sexo: 'MACHO',
    idade: '',
    peso: '',
    dataChegada: '',
    disponivelAdocao: 'Sim',
  }
}

export function paraFormulario(animal) {
  return {
    nome: animal.nome ?? '',
    tipo: animal.tipo ?? 'CANINO',
    racaEspecie: animal.racaEspecie ?? '',
    sexo: animal.sexo ? 'FEMEA' : 'MACHO',
    idade: animal.idade != null ? String(animal.idade) : '',
    peso: animal.peso != null ? String(animal.peso) : '',
    dataChegada: animal.dataChegada ?? '',
    disponivelAdocao: animal.disponivelAdocao ? 'Sim' : 'Não',
  }
}

export function paraPayload(valores) {
  return {
    nome: valores.nome.trim(),
    tipo: valores.tipo,
    racaEspecie: valores.racaEspecie.trim() || null,
    sexo: valores.sexo === 'FEMEA',
    idade: Number(String(valores.idade).trim()),
    peso: Number(String(valores.peso).replace(',', '.')),
    dataChegada: valores.dataChegada ? valores.dataChegada : null,
    disponivelAdocao: valores.disponivelAdocao === 'Sim',
  }
}

export function validar(valores) {
  if (!valores.nome.trim()) return 'Informe o nome.'
  if (!valores.tipo) return 'Selecione o tipo.'
  if (!/^\d+$/.test(String(valores.idade).trim())) {
    return 'Informe a idade em anos (número inteiro maior ou igual a 0).'
  }
  const peso = Number(String(valores.peso).replace(',', '.'))
  if (!valores.peso || Number.isNaN(peso) || peso <= 0) {
    return 'Informe o peso em kg (maior que 0).'
  }
  return ''
}

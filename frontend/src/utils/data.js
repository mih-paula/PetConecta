export function formatarData(valor) {
  if (!valor) return ''
  const partes = String(valor).split('-')
  if (partes.length !== 3) return String(valor)
  const [ano, mes, dia] = partes
  return `${dia}/${mes}/${ano}`
}

export function formatarDataHora(valor) {
  if (!valor) return ''
  const data = new Date(valor)
  if (Number.isNaN(data.getTime())) return String(valor)
  return data.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })
}

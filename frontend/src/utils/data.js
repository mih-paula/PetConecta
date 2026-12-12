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

export function dataDeHoje() {
  const agora = new Date()
  const mes = String(agora.getMonth() + 1).padStart(2, '0')
  const dia = String(agora.getDate()).padStart(2, '0')
  return `${agora.getFullYear()}-${mes}-${dia}`
}

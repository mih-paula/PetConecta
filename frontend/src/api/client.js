// Em dev aponta para o backend local; no build de produção usa a mesma origem
// (o frontend é servido pelo próprio Spring Boot), a menos que VITE_API_URL seja definido.
const BASE_URL = import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? 'http://localhost:8080' : '')

let credentials = null
let onUnauthorized = null

export function setCredentials(next) {
  credentials = next
}

export function clearCredentials() {
  credentials = null
}

export function setUnauthorizedHandler(handler) {
  onUnauthorized = handler
}

export class ApiError extends Error {
  constructor(status, message) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

function encodeBasic({ email, senha }) {
  const bytes = new TextEncoder().encode(`${email}:${senha}`)
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return `Basic ${btoa(binary)}`
}

function extrairMensagem(data) {
  if (typeof data === 'string' && data.trim()) return data

  if (data && typeof data === 'object') {
    if (Array.isArray(data.errors) && data.errors.length > 0) {
      const detalhes = data.errors
        .map((erro) => (erro.field ? `${erro.field}: ${erro.defaultMessage}` : erro.defaultMessage))
        .filter(Boolean)
      if (detalhes.length > 0) return detalhes.join('; ')
    }
    if (data.message) return data.message
  }

  return 'Não foi possível concluir a solicitação.'
}

async function request(path, { method = 'GET', body, auth, skipAuthRedirect = false } = {}) {
  const headers = { Accept: 'application/json' }
  const credential = auth ?? credentials
  if (credential) headers.Authorization = encodeBasic(credential)
  if (body !== undefined) headers['Content-Type'] = 'application/json'

  let response
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new ApiError(0, 'Não foi possível conectar ao servidor.')
  }

  if (response.status === 401 && !skipAuthRedirect) {
    clearCredentials()
    onUnauthorized?.()
    throw new ApiError(401, 'Sessão expirada. Faça login novamente.')
  }

  if (response.status === 403) {
    throw new ApiError(403, 'Você não tem permissão para isso.')
  }

  if (response.status >= 500) {
    throw new ApiError(response.status, 'Erro no servidor.')
  }

  const text = await response.text()
  let data = null
  if (text) {
    try {
      data = JSON.parse(text)
    } catch {
      data = text
    }
  }

  if (!response.ok) {
    throw new ApiError(response.status, extrairMensagem(data))
  }

  return data
}

export const api = {
  get: (path, options) => request(path, { ...options, method: 'GET' }),
  post: (path, body, options) => request(path, { ...options, method: 'POST', body }),
  put: (path, body, options) => request(path, { ...options, method: 'PUT', body }),
  patch: (path, body, options) => request(path, { ...options, method: 'PATCH', body }),
  delete: (path, options) => request(path, { ...options, method: 'DELETE' }),
}

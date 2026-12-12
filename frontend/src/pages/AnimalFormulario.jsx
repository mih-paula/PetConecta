import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import AnimalForm from '../components/animal/AnimalForm'
import EstadoCastradoFields from '../components/prontuario/EstadoCastradoFields'
import { atualizar, buscarPorId, criar } from '../api/animais'
import { salvar as salvarProntuario } from '../api/prontuarios'
import { ApiError } from '../api/client'
import { paraFormulario, paraPayload, validar, valoresIniciais } from '../utils/animal'
import { ESTADO_SAUDE_PADRAO, SITUACAO_CASTRADO_PADRAO } from '../utils/prontuario'

export default function AnimalFormulario() {
  const { id } = useParams()
  const navigate = useNavigate()
  const editando = Boolean(id)

  const [valores, setValores] = useState(valoresIniciais)
  const [prontuario, setProntuario] = useState(() => ({
    estadoSaude: ESTADO_SAUDE_PADRAO,
    situacaoCastrado: SITUACAO_CASTRADO_PADRAO,
  }))
  const [carregando, setCarregando] = useState(editando)
  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState('')
  const [erroCarregamento, setErroCarregamento] = useState(null)

  useEffect(() => {
    if (!editando) return
    let ativo = true
    setCarregando(true)
    setErroCarregamento(null)

    buscarPorId(id)
      .then((animal) => {
        if (ativo) setValores(paraFormulario(animal))
      })
      .catch((e) => {
        if (!ativo) return
        if (e instanceof ApiError && e.status === 401) return
        setErroCarregamento(e instanceof ApiError && e.status === 404 ? 'naoEncontrado' : 'servidor')
      })
      .finally(() => {
        if (ativo) setCarregando(false)
      })

    return () => {
      ativo = false
    }
  }, [editando, id])

  async function aoSalvar(event) {
    event.preventDefault()
    setErro('')

    const validacao = validar(valores)
    if (validacao) {
      setErro(validacao)
      return
    }

    setSalvando(true)
    try {
      const payload = paraPayload(valores)

      if (editando) {
        const salvo = await atualizar(id, payload)
        navigate(`/animais/${salvo.id}`)
        return
      }

      const salvo = await criar(payload)
      try {
        await salvarProntuario(salvo.id, prontuario)
        navigate(`/animais/${salvo.id}`)
      } catch (e) {
        if (e instanceof ApiError && e.status === 401) return
        navigate(`/animais/${salvo.id}`, {
          replace: true,
          state: {
            mensagem: 'Animal salvo, mas o prontuário não foi salvo. Preencha-o aqui.',
          },
        })
      }
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) return
      setErro(e.message || 'Não foi possível salvar o animal.')
    } finally {
      setSalvando(false)
    }
  }

  function cancelar() {
    navigate(editando ? `/animais/${id}` : '/animais')
  }

  if (carregando) {
    return (
      <section className="mx-auto max-w-5xl">
        <p className="font-bold text-white">Carregando...</p>
      </section>
    )
  }

  if (erroCarregamento) {
    return (
      <section className="mx-auto max-w-5xl">
        <div className="rounded-2xl border border-brand-border bg-brand-cream p-6 text-center">
          <p className="font-extrabold text-brand-red">
            {erroCarregamento === 'naoEncontrado' ? 'Animal não encontrado.' : 'Erro no servidor.'}
          </p>
          <button
            type="button"
            onClick={() => navigate('/animais')}
            className="mt-4 rounded-lg border-2 border-brand-blue px-6 py-2 font-extrabold text-brand-blue transition-colors hover:bg-brand-blue hover:text-white"
          >
            Voltar
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-5xl">
      <AnimalForm
        titulo={editando ? 'Editar Animal' : 'Cadastro de Animal'}
        valores={valores}
        onChange={setValores}
        onSubmit={aoSalvar}
        onCancelar={cancelar}
        salvando={salvando}
        erro={erro}
      >
        {!editando && (
          <div className="border-t border-brand-border pt-4">
            <h3 className="mb-3 font-extrabold text-brand-blue">Prontuário</h3>
            <EstadoCastradoFields valores={prontuario} onChange={setProntuario} />
          </div>
        )}
      </AnimalForm>
    </section>
  )
}

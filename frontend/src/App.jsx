import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import Animais from './pages/Animais'
import AnimalDetalhe from './pages/AnimalDetalhe'
import AnimalFormulario from './pages/AnimalFormulario'
import AnimalHistorico from './pages/AnimalHistorico'
import ArquivarAnimal from './pages/ArquivarAnimal'
import ArquivamentoDetalhe from './pages/ArquivamentoDetalhe'
import Arquivamentos from './pages/Arquivamentos'
import Login from './pages/Login'
import TrocarSenha from './pages/TrocarSenha'
import VoluntarioNovo from './pages/VoluntarioNovo'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/senha" element={<TrocarSenha />} />

        <Route element={<Layout />}>
          <Route path="/animais" element={<Animais />} />
          <Route path="/animais/novo" element={<AnimalFormulario />} />
          <Route path="/animais/:id" element={<AnimalDetalhe />} />
          <Route path="/animais/:id/editar" element={<AnimalFormulario />} />
          <Route
            path="/animais/:id/historico"
            element={<AnimalHistorico />}
          />

          <Route element={<ProtectedRoute papel="COORDENADOR" />}>
            <Route
              path="/voluntarios/novo"
              element={<VoluntarioNovo />}
            />
            <Route path="/arquivamentos" element={<Arquivamentos />} />
            <Route path="/arquivamentos/:idAnimal" element={<ArquivamentoDetalhe />} />
            <Route path="/animais/:id/arquivar" element={<ArquivarAnimal />} />
          </Route>
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/animais" replace />} />
      <Route path="*" element={<Navigate to="/animais" replace />} />
    </Routes>
  )
}

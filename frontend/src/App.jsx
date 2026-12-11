import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import Animais from './pages/Animais'
import AnimalDetalhe from './pages/AnimalDetalhe'
import AnimalFormulario from './pages/AnimalFormulario'
import EmConstrucao from './pages/EmConstrucao'
import Login from './pages/Login'
import TrocarSenha from './pages/TrocarSenha'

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
            element={<EmConstrucao titulo="Histórico do Animal" />}
          />

          <Route element={<ProtectedRoute papel="COORDENADOR" />}>
            <Route
              path="/voluntarios/novo"
              element={<EmConstrucao titulo="Cadastro de Voluntário" />}
            />
            <Route path="/arquivamentos" element={<EmConstrucao titulo="Arquivamentos" />} />
            <Route path="/animais/:id/arquivar" element={<EmConstrucao titulo="Arquivar Animal" />} />
          </Route>
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/animais" replace />} />
      <Route path="*" element={<Navigate to="/animais" replace />} />
    </Routes>
  )
}

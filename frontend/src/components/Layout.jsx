import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Archive, LogOut, PawPrint, Plus, Search, UserPlus } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const itemBase =
  'flex h-14 w-14 items-center justify-center rounded-2xl transition-all hover:scale-105'

function SidebarItem({ to, label, icon: Icon, badge }) {
  return (
    <NavLink
      to={to}
      title={label}
      aria-label={label}
      className={({ isActive }) =>
        `${itemBase} ${
          isActive
            ? 'bg-brand-orange text-white shadow-lg'
            : 'bg-brand-lightorange text-brand-blue hover:bg-brand-orange hover:text-white'
        }`
      }
    >
      <span className="relative flex items-center justify-center">
        <Icon className="h-6 w-6" />
        {badge}
      </span>
    </NavLink>
  )
}

export default function Layout() {
  const { usuario, logout } = useAuth()
  const navigate = useNavigate()
  const coordenador = usuario?.papel === 'COORDENADOR'

  function sair() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="relative flex h-screen w-full overflow-hidden bg-brand-blue font-sans text-brand-blue">
      <PawPrint className="pointer-events-none fixed -bottom-20 -left-20 z-0 h-[500px] w-[500px] -rotate-12 text-white/5" />

      <aside className="z-20 flex h-full w-24 shrink-0 flex-col items-center gap-4 border-r border-brand-border bg-brand-cream py-6 shadow-xl">
        <SidebarItem to="/animais" label="Buscar animais" icon={Search} />
        <SidebarItem
          to="/animais/novo"
          label="Cadastrar animal"
          icon={PawPrint}
          badge={<Plus className="absolute -right-2 -top-2 h-3.5 w-3.5 stroke-[3]" />}
        />

        {coordenador && (
          <>
            <SidebarItem to="/voluntarios/novo" label="Cadastrar voluntário" icon={UserPlus} />
            <div className="my-1 h-1 w-8 rounded-full bg-brand-border" />
            <SidebarItem to="/arquivamentos" label="Arquivamentos" icon={Archive} />
          </>
        )}

        <button
          type="button"
          onClick={sair}
          title="Sair"
          aria-label="Sair"
          className="mt-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-600 transition-all hover:bg-red-500 hover:text-white"
        >
          <LogOut className="h-5 w-5" />
        </button>
      </aside>

      <main className="z-10 h-full flex-1 overflow-y-auto p-8">
        <Outlet />
      </main>
    </div>
  )
}

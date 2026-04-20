import {
  CalendarDays,
  Coins,
  Gauge,
  Home,
  ListTodo,
  LogOut,
  ShoppingBasket,
  Users,
} from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useHousehold } from '../../context/HouseholdContext'

const navItems = [
  { to: '/', label: 'Dashboard', icon: Gauge },
  { to: '/chores', label: 'Chores', icon: ListTodo },
  { to: '/groceries', label: 'Groceries', icon: ShoppingBasket },
  { to: '/snacks', label: 'Snack Vault', icon: Home },
  { to: '/budget', label: 'Budget', icon: Coins },
  { to: '/calendar', label: 'Calendar', icon: CalendarDays },
  { to: '/members', label: 'Roomies', icon: Users },
]

export default function AppShell() {
  const { logout, user } = useAuth()
  const { household, members, activeMemberId, setActiveMemberId } = useHousehold()

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-block">
          <div className="brand-mark">C</div>
          <div>
            <h1>CribOS</h1>
            <p>{household.name} · {household.inviteCode}</p>
          </div>
        </div>

        <nav className="nav-list" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink key={item.to} to={item.to} end={item.to === '/'}>
                <Icon size={18} />
                {item.label}
              </NavLink>
            )
          })}
        </nav>

        <div className="active-member">
          <label htmlFor="activeMember">Acting as</label>
          <select
            id="activeMember"
            value={activeMemberId}
            onChange={(event) => setActiveMemberId(event.target.value)}
          >
            {members.map((member) => (
              <option key={member.id} value={member.id}>
                {member.name}
              </option>
            ))}
          </select>
        </div>

        <button className="ghost-button logout" onClick={logout}>
          <LogOut size={17} />
          Log out {user?.name}
        </button>
      </aside>

      <main className="main-panel">
        <Outlet />
      </main>
    </div>
  )
}

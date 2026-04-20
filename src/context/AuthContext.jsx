/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const AuthContext = createContext(null)

const demoUser = {
  id: 'm1',
  name: 'Vaishnavi',
  email: 'vaishnavi@cribos.app',
  householdId: 'house-302',
}

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('flatmate-user', demoUser)

  const login = ({ name, email }) => {
    setUser({
      id: 'm1',
      name: name || 'Vaishnavi',
      email: email || demoUser.email,
      householdId: 'house-302',
    })
  }

  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: Boolean(user) }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}

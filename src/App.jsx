import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppShell from './components/common/AppShell'
import { AuthProvider } from './context/AuthContext'
import { HouseholdProvider } from './context/HouseholdContext'
import ProtectedRoute from './routes/ProtectedRoute'
import './App.css'

const Dashboard = lazy(() => import('./pages/Dashboard'))
const Chores = lazy(() => import('./pages/Chores'))
const Groceries = lazy(() => import('./pages/Groceries'))
const Snacks = lazy(() => import('./pages/Snacks'))
const Budget = lazy(() => import('./pages/Budget'))
const Calendar = lazy(() => import('./pages/Calendar'))
const Members = lazy(() => import('./pages/Members'))
const Login = lazy(() => import('./pages/Login'))

function LoadingScreen() {
  return <div className="loading-screen">Loading the household command center...</div>
}

export default function App() {
  return (
    <AuthProvider>
      <HouseholdProvider>
        <BrowserRouter>
          <Suspense fallback={<LoadingScreen />}>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route element={<ProtectedRoute />}>
                <Route element={<AppShell />}>
                  <Route index element={<Dashboard />} />
                  <Route path="chores" element={<Chores />} />
                  <Route path="groceries" element={<Groceries />} />
                  <Route path="snacks" element={<Snacks />} />
                  <Route path="budget" element={<Budget />} />
                  <Route path="calendar" element={<Calendar />} />
                  <Route path="members" element={<Members />} />
                </Route>
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </HouseholdProvider>
    </AuthProvider>
  )
}

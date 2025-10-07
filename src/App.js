// src/App.jsx
import React, { useEffect, useState } from 'react'
import Login from './pages/Login'
import Signup from './pages/Signup'
import ForgotPassword from './pages/ForgotPassword'
import Home from './pages/Home'

export default function App() {
  const [route, setRoute] = useState('login') // 'login' | 'signup' | 'forgot' | 'home'
  const [currentUser, setCurrentUser] = useState(null)

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem('currentUser') || 'null')
    if (u) {
      setCurrentUser(u)
      setRoute('home')
    }
  }, [])

  function handleLogin(user) {
    localStorage.setItem('currentUser', JSON.stringify(user))
    setCurrentUser(user)
    setRoute('home')
  }

  function handleLogout() {
    localStorage.removeItem('currentUser')
    setCurrentUser(null)
    setRoute('login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto p-4">
        {route === 'login' && (
          <Login
            onRouteChange={setRoute}
            onLogin={handleLogin}
          />
        )}

        {route === 'signup' && (
          <Signup onRouteChange={setRoute} />
        )}

        {route === 'forgot' && (
          <ForgotPassword onRouteChange={setRoute} />
        )}

        {route === 'home' && currentUser && (
          <Home user={currentUser} onLogout={handleLogout} />
        )}
      </div>
    </div>
  )
}
import React, { useState, useEffect } from 'react'
import { applyTheme, getSavedTheme } from '../theme.js'
import { logoutUser } from '../services/authService.js'
import { useNavigate } from 'react-router-dom'

export default function Settings() {
  const navigate = useNavigate()
  const [theme, setTheme] = useState('light')
  useEffect(() => {
    setTheme(getSavedTheme())
  }, [])
  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    applyTheme(next)
  }
  return (
    <div className="space-y-6">
      <h1 className="page-title">Settings</h1>
      <div className="card p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Dark mode</p>
            <p className="text-sm text-gray-500">Toggle theme</p>
          </div>
          <button onClick={toggleTheme} className="px-4 py-2 rounded-xl bg-gray-900 text-white">{theme === 'dark' ? 'Disable' : 'Enable'}</button>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Logout</p>
            <p className="text-sm text-gray-500">Sign out of your account</p>
          </div>
          <button onClick={async ()=> { await logoutUser(); navigate('/login') }} className="px-4 py-2 rounded-xl border border-gray-200 hover:bg-gray-50">Logout</button>
        </div>
      </div>
    </div>
  )
}



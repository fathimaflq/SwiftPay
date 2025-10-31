import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser } from '../services/authService.js'

export default function Signup() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  async function onSubmit(e) {
    e.preventDefault()
    try {
      await registerUser(name, email, password)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    }
  }
  return (
    <div className="min-h-screen grid md:grid-cols-2">
      <div className="hidden md:block sp-gradient" />
      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Create your account</h2>
          <p className="text-gray-500 mb-6">Join SwiftPay in minutes</p>
          <form className="space-y-4" onSubmit={onSubmit}>
            <div>
              <label className="text-sm text-gray-600">Full name</label>
              <input value={name} onChange={(e)=>setName(e.target.value)} className="mt-1 w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-3 py-2 focus:ring-2 focus:ring-teal-500" placeholder="Alex Morgan" />
            </div>
            <div>
              <label className="text-sm text-gray-600">Email</label>
              <input value={email} onChange={(e)=>setEmail(e.target.value)} className="mt-1 w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-3 py-2 focus:ring-2 focus:ring-teal-500" placeholder="you@example.com" />
            </div>
            <div>
              <label className="text-sm text-gray-600">Password</label>
              <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} className="mt-1 w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-3 py-2 focus:ring-2 focus:ring-teal-500" placeholder="••••••••" />
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button type="submit" className="w-full py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-medium">Create account</button>
          </form>
          <p className="mt-4 text-sm text-gray-600">Have an account? <Link to="/login" className="text-teal-600 underline">Sign in</Link></p>
        </div>
      </div>
    </div>
  )
}



import React from 'react'
import { Link } from 'react-router-dom'

export default function Welcome() {
  return (
    <div className="min-h-screen sp-gradient grid place-items-center text-white">
      <div className="max-w-2xl text-center px-6">
        <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full text-sm mb-6">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Live FX rates • Best global transfer experience
        </div>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          SwiftPay
          <span className="block text-lg md:text-2xl font-medium mt-3">Blockchain-powered global transfers by Team Atmosphere</span>
        </h1>
        <p className="mt-6 text-white/90">
          Send and receive money worldwide in seconds. Secure. Low fees. Beautiful experience.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <Link to="/signup" className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-medium">Get Started</Link>
          <Link to="/login" className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium">I already have an account</Link>
        </div>
      </div>
    </div>
  )
}



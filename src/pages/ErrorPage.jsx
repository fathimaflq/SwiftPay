import React from 'react'
import { Link } from 'react-router-dom'

export default function ErrorPage() {
  return (
    <div className="min-h-[60vh] grid place-items-center">
      <div className="text-center">
        <p className="text-sm text-gray-500">Oops, something went wrong.</p>
        <h1 className="text-3xl font-semibold mt-2">Error</h1>
        <Link to="/" className="mt-6 inline-block px-5 py-2 rounded-xl bg-gray-900 text-white">Back home</Link>
      </div>
    </div>
  )
}



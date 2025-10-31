import React, { useEffect, useState } from 'react'
import { useAuthState } from 'react-firebase-hooks/auth'
import { auth, db } from '../firebase'
import { doc, onSnapshot } from 'firebase/firestore'

export default function ReceiveMoney() {
  const [copied, setCopied] = useState(false)
  const [authUser] = useAuthState(auth)
  const [walletId, setWalletId] = useState('')

  useEffect(() => {
    if (!authUser) return
    const unsub = onSnapshot(doc(db, 'users', authUser.uid), (snap) => {
      const data = snap.data() || {}
      setWalletId(data.walletId || `uid:${authUser.uid.slice(0,6)}...`)
    })
    return () => unsub()
  }, [authUser])

  function copyId() {
    const val = walletId || ''
    navigator.clipboard.writeText(val).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    })
  }
  return (
    <div className="space-y-6">
      <h1 className="page-title">Receive Money</h1>
      <div className="card p-6 grid md:grid-cols-2 gap-6 items-center">
        <div>
          <p className="text-sm text-gray-600">Your wallet ID</p>
          <p className="mt-1 font-mono text-gray-900 dark:text-gray-100 text-lg">
            {walletId || '—'}
          </p>
          <button onClick={copyId} className="mt-3 px-4 py-2 rounded-xl bg-gray-900 text-white text-sm">{copied ? 'Copied!' : 'Copy'}</button>
        </div>
        <div className="justify-self-center">
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
            <img src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=swiftpay:%20wallet%3D%20${encodeURIComponent(walletId)}`} alt="qr" className="h-44 w-44" />
          </div>
          <p className="text-center text-xs text-gray-500 mt-2">Scan to receive</p>
        </div>
      </div>
    </div>
  )
}



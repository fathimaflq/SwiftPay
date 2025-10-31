import React, { useEffect, useState } from 'react'
import { useAuthState } from 'react-firebase-hooks/auth'
import { auth, db } from '../firebase'
import { doc, onSnapshot, updateDoc } from 'firebase/firestore'

export default function Profile() {
  const [authUser] = useAuthState(auth)
  const [name, setName] = useState('')
  const [walletId, setWalletId] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!authUser) return
    const unsub = onSnapshot(doc(db, 'users', authUser.uid), (snap) => {
      const data = snap.data() || {}
      setName(data.name || authUser.displayName || '')
      setWalletId(data.walletId || `uid:${authUser.uid.slice(0,6)}...`)
    })
    return () => unsub()
  }, [authUser])

  async function save() {
    if (!authUser) return
    setSaving(true)
    try {
      await updateDoc(doc(db, 'users', authUser.uid), { name })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="page-title">Profile</h1>
      <div className="card p-6 grid md:grid-cols-2 gap-6">
        <div>
          <p className="text-sm text-gray-600">Name</p>
          <input value={name} onChange={(e)=>setName(e.target.value)} className="mt-1 w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-3 py-2" />
        </div>
        <div>
          <p className="text-sm text-gray-600">Wallet ID</p>
          <input disabled value={walletId} className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2 bg-gray-50" />
        </div>
        <div className="md:col-span-2">
          <button onClick={save} className="px-5 py-2 rounded-xl bg-gray-900 text-white">{saving ? 'Saving...' : 'Save changes'}</button>
        </div>
      </div>
    </div>
  )
}



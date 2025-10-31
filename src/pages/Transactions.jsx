import React, { useEffect, useState } from 'react'
import { useAuthState } from 'react-firebase-hooks/auth'
import { auth } from '../firebase'
import { subscribeUserTransactions } from '../services/txService.js'

export default function Transactions() {
  const [user] = useAuthState(auth)
  const [txs, setTxs] = useState([])
  useEffect(() => {
    if (!user) return
    const unsub = subscribeUserTransactions(user.uid, (snap) => {
      setTxs(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    })
    return () => unsub()
  }, [user])
  return (
    <div className="space-y-6">
      <h1 className="page-title">Transactions</h1>
      <div className="card p-5">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500 dark:text-gray-400">
              <th className="py-2">Name</th>
              <th className="py-2">Type</th>
              <th className="py-2">Amount</th>
              <th className="py-2">Time</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {txs.map(tx => (
              <tr key={tx.id}>
                <td className="py-3 font-medium text-gray-900 dark:text-gray-100">{tx.counterparty || 'Counterparty'}</td>
                <td className="py-3 capitalize">{tx.direction}</td>
                <td className={`py-3 font-medium ${tx.direction === 'received' ? 'text-emerald-600' : 'text-gray-900 dark:text-gray-100'}`}>{tx.direction === 'received' ? '+' : ''}${Number(tx.amount||0).toLocaleString()}</td>
                <td className="py-3 text-gray-500 dark:text-gray-400">{tx.timestamp?.toDate ? tx.timestamp.toDate().toLocaleString() : ''}</td>
                <td className="py-3"><span className="px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs">{tx.status || 'completed'}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}



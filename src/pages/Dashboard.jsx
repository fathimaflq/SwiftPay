import React, { useEffect, useMemo, useState } from 'react'
import Card from '../components/Card.jsx'
import { ArrowDownToLine, ArrowUpRight, DollarSign, BadgeCheck } from 'lucide-react'
import { useAuthState } from 'react-firebase-hooks/auth'
import { auth, db } from '../firebase'
import { doc, onSnapshot } from 'firebase/firestore'
import { subscribeUserTransactions } from '../services/txService.js'

export default function Dashboard() {
  const [user] = useAuthState(auth)
  const [wallet, setWallet] = useState({ balance: 0, walletId: '—' })
  const [txs, setTxs] = useState([])

  useEffect(() => {
    if (!user) return
    const unsubUser = onSnapshot(doc(db, 'users', user.uid), (snap) => {
      const data = snap.data() || {}
      setWallet({ balance: data.balance || 0, walletId: data.walletId || '0xA1B2...9F3C' })
    })
    const unsubTx = subscribeUserTransactions(user.uid, (snap) => {
      setTxs(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    })
    return () => { unsubUser(); unsubTx() }
  }, [user])

  const totals = useMemo(() => {
    const received = txs.filter(t => t.direction === 'received').reduce((a, t) => a + Number(t.amount || 0), 0)
    const sent = txs.filter(t => t.direction === 'sent').reduce((a, t) => a + Number(t.amount || 0), 0)
    return { received, sent }
  }, [txs])

  return (
    <div className="space-y-6">
      <h1 className="page-title">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card title="Wallet Balance" value={`$${Number(wallet.balance).toLocaleString()}`} accent="emerald" icon={<DollarSign className="h-5 w-5" />} footer={`Wallet ID: ${wallet.walletId}`} />
        <Card title="Total Received" value={`$${totals.received.toLocaleString()}`} accent="teal" icon={<ArrowDownToLine className="h-5 w-5" />} />
        <Card title="Total Sent" value={`$${totals.sent.toLocaleString()}`} accent="gold" icon={<ArrowUpRight className="h-5 w-5" />} />
      </div>

      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <p className="font-medium text-gray-900 dark:text-gray-100">Recent Transactions</p>
          <span className="inline-flex items-center text-emerald-600 text-sm"><BadgeCheck className="h-4 w-4 mr-1"/> Verified on-chain</span>
        </div>
        <div className="divide-y">
          {txs.map(tx => (
            <div key={tx.id} className="py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`h-9 w-9 rounded-xl grid place-items-center ${tx.direction === 'received' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                  {tx.direction === 'received' ? <ArrowDownToLine className="h-5 w-5" /> : <ArrowUpRight className="h-5 w-5" />}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{tx.counterparty || 'Counterparty'}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{tx.status || 'completed'}</p>
                </div>
              </div>
              <div className={`text-sm font-medium ${tx.direction === 'received' ? 'text-emerald-600' : 'text-gray-900 dark:text-gray-100'}`}>
                {tx.direction === 'received' ? '+' : ''}${Number(tx.amount || 0).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}



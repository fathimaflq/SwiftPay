import React, { useState } from 'react'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { useAuthState } from 'react-firebase-hooks/auth'
import { auth } from '../firebase'
import { createTransaction } from '../services/txService.js'

export default function SendMoney() {
  const [user] = useAuthState(auth)
  const [sent, setSent] = useState(false)
  const countries = [
    { code: 'US', dial: '+1', flag: '🇺🇸', name: 'United States' },
    { code: 'GB', dial: '+44', flag: '🇬🇧', name: 'United Kingdom' },
    { code: 'IN', dial: '+91', flag: '🇮🇳', name: 'India' },
    { code: 'NG', dial: '+234', flag: '🇳🇬', name: 'Nigeria' }
  ]
  const [countryIdx, setCountryIdx] = useState(0)
  const [phone, setPhone] = useState('')

  async function handleSend() {
    setSent(true)
    try {
      await createTransaction({
        userId: user?.uid || 'anon',
        direction: 'sent',
        counterparty: recipient,
        amount: Number(amount || 0),
        currency,
        note,
        phone
      })
    } finally {
      setTimeout(() => setSent(false), 2000)
    }
  }
  return (
    <div className="space-y-6">
      <h1 className="page-title">Send Money</h1>
      <div className="card p-6">
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-600">Recipient</label>
            <input className="mt-1 w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-3 py-2 focus:ring-2 focus:ring-teal-500" placeholder="Wallet ID / Username" />
          </div>
          <div>
            <label className="text-sm text-gray-600">Amount</label>
            <input className="mt-1 w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-3 py-2 focus:ring-2 focus:ring-teal-500" placeholder="0.00" />
          </div>
          <div>
            <label className="text-sm text-gray-600">Phone number</label>
            <div className="mt-1 flex gap-2">
              <div className="relative">
                <select
                  className="h-[42px] rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 pl-8 pr-8 text-sm"
                  value={countryIdx}
                  onChange={(e) => setCountryIdx(Number(e.target.value))}
                >
                  {countries.map((c, i) => (
                    <option key={c.code} value={i}>{`${c.flag}  ${c.dial}`}</option>
                  ))}
                </select>
                <span className="absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none">{countries[countryIdx].flag}</span>
              </div>
              <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">{countries[countryIdx].dial}</span>
                <input
                  className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 pl-14 pr-3 py-2 focus:ring-2 focus:ring-teal-500"
                  placeholder="555 000 1234"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  inputMode="tel"
                />
              </div>
            </div>
          </div>
          <div>
            <label className="text-sm text-gray-600">Currency</label>
            <select className="mt-1 w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-3 py-2 focus:ring-2 focus:ring-teal-500">
              <option>USD</option>
              <option>EUR</option>
              <option>GBP</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-gray-600">Note</label>
            <input className="mt-1 w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-3 py-2 focus:ring-2 focus:ring-teal-500" placeholder="Optional message" />
          </div>
          <div className="md:col-span-2 flex items-center gap-3">
            <button type="button" onClick={handleSend} className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white">
              <ArrowUpRight className="h-5 w-5" /> Send now
            </button>
            {sent && (
              <span className="inline-flex items-center gap-2 text-emerald-600 text-sm">
                <CheckCircle2 className="h-4 w-4" /> Transaction successful
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}



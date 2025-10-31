import React from 'react'

function Stat({ label, value, sub }) {
  return (
    <div className="card p-5">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-gray-900">{value}</p>
      {sub ? <p className="text-xs text-gray-500 mt-2">{sub}</p> : null}
    </div>
  )
}

export default function Admin() {
  return (
    <div className="space-y-6">
      <h1 className="page-title">Admin Analytics</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Stat label="Total Volume (30d)" value="$1.2M" sub="+12% vs last month" />
        <Stat label="Active Users" value="8,421" sub="+4%" />
        <Stat label="Avg. Transaction" value="$245" sub="-2%" />
        <Stat label="Fees Collected" value="$18,230" sub="+6%" />
      </div>
      <div className="card p-6 h-72 grid place-items-center text-gray-500">
        <p>Charts placeholder</p>
      </div>
    </div>
  )
}



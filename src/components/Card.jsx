import React from 'react'

const accentClasses = {
  emerald: 'bg-emerald-50 text-emerald-600',
  teal: 'bg-teal-50 text-teal-600',
  gold: 'bg-amber-50 text-amber-600'
}

export default function Card({ title, value, icon, accent = 'emerald', footer }) {
  const accentClass = accentClasses[accent] || accentClasses.emerald
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
          <p className="mt-1 text-2xl font-semibold text-gray-900 dark:text-gray-100">{value}</p>
        </div>
        <div className={`h-10 w-10 rounded-xl grid place-items-center ${accentClass}`}>{icon}</div>
      </div>
      {footer ? <div className="mt-4 text-xs text-gray-500 dark:text-gray-400">{footer}</div> : null}
    </div>
  )
}



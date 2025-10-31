import React from 'react'
import { NavLink } from 'react-router-dom'
import { Home, Send, ArrowDownToLine, Wallet, ReceiptText, User, Settings, ShieldCheck, LogIn, UserPlus } from 'lucide-react'

const LinkItem = ({ to, icon: Icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
  >
    <Icon className="h-5 w-5" />
    <span>{label}</span>
  </NavLink>
)

export default function Sidebar() {
  return (
    <aside className="hidden md:flex md:w-72 h-screen fixed left-0 top-0 sp-gradient text-white">
      <div className="flex flex-col gap-6 w-full p-6">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 grid place-items-center rounded-xl bg-white/20">💱</div>
          <div>
            <p className="text-lg font-semibold tracking-wide">SwiftPay</p>
            <p className="text-xs text-white/80">by Team Atmosphere</p>
          </div>
        </div>

        <div className="space-y-1">
          <LinkItem to="/" icon={Home} label="Welcome" />
          <LinkItem to="/login" icon={LogIn} label="Login" />
          <LinkItem to="/signup" icon={UserPlus} label="Signup" />
        </div>

        <div className="mt-2 space-y-1">
          <p className="text-xs uppercase tracking-wider text-white/70 px-4">App</p>
          <LinkItem to="/dashboard" icon={Wallet} label="Dashboard" />
          <LinkItem to="/send" icon={Send} label="Send Money" />
          <LinkItem to="/receive" icon={ArrowDownToLine} label="Receive Money" />
          <LinkItem to="/transactions" icon={ReceiptText} label="Transactions" />
          <LinkItem to="/profile" icon={User} label="Profile" />
          <LinkItem to="/settings" icon={Settings} label="Settings" />
        </div>

        <div className="mt-auto space-y-1">
          <p className="text-xs uppercase tracking-wider text-white/70 px-4">Admin</p>
          <LinkItem to="/admin" icon={ShieldCheck} label="Analytics" />
        </div>
      </div>
    </aside>
  )
}



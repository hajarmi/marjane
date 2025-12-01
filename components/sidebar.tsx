"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Users, UserPlus, UserMinus, TrendingUp, BarChart3 } from "lucide-react"
import { cn } from "@/lib/utils"

const menuItems = [
  { href: "/overview", label: "Overview", icon: BarChart3 },
  { href: "/effectifs", label: "Effectifs", icon: Users },
  { href: "/entrees", label: "Entrées", icon: UserPlus },
  { href: "/departs", label: "Départs", icon: UserMinus },
  { href: "/turnover", label: "Turnover", icon: TrendingUp },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-gradient-to-b from-blue-900 to-blue-950 text-white min-h-screen p-6 shadow-2xl">
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight">Marjane RH</h2>
        <p className="text-blue-300 text-sm mt-1">Dashboard Analytics</p>
      </div>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                "hover:bg-blue-800/50 hover:translate-x-1",
                isActive && "bg-blue-800 shadow-lg font-semibold",
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="mt-auto pt-8 border-t border-blue-800">
        <div className="text-xs text-blue-300">
          <p></p>
          <p className="font-semibold text-white mt-1">Frontline/Hajar.mira</p>
        </div>
      </div>
    </aside>
  )
}

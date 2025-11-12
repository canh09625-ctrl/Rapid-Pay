"use client"

import { Home, History, ScanLine, User, Wallet } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

interface BottomNavProps {
  currentTab: string
  onTabChange: (tab: string) => void
  onProfileClick: () => void
}

export function BottomNav({ currentTab, onTabChange, onProfileClick }: BottomNavProps) {
  const { t } = useLanguage()

  const navItems = [
    { id: "home", icon: Home, label: t.home },
    { id: "wallet", icon: Wallet, label: t.cards },
    { id: "scan", icon: ScanLine, label: t.scan },
    { id: "history", icon: History, label: t.history },
    { id: "profile", icon: User, label: t.profile },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border">
      <div className="max-w-md mx-auto px-2 py-2">
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const isActive = currentTab === item.id
            const Icon = item.icon

            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === "profile") {
                    onProfileClick()
                  } else {
                    onTabChange(item.id)
                  }
                }}
                className={`flex flex-col items-center gap-1 py-2 px-4 rounded-xl transition-colors ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {item.id === "scan" ? (
                  <div className="w-12 h-12 -mt-6 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
                    <Icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                ) : (
                  <Icon className={`h-6 w-6 ${isActive ? "text-primary" : ""}`} />
                )}
                <span className={`text-xs font-medium ${item.id === "scan" ? "mt-1" : ""}`}>{item.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </nav>
  )
}

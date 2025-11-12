"use client"

import { ArrowDownToLine, ArrowUpFromLine, CreditCard, Repeat } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"

interface QuickActionsProps {
  onActionClick: (action: "deposit" | "withdraw" | "transfer" | "pay") => void
}

export function QuickActions({ onActionClick }: QuickActionsProps) {
  const { t } = useLanguage()

  const actions = [
    { id: "deposit" as const, icon: ArrowDownToLine, label: t.deposit, color: "bg-primary" },
    { id: "withdraw" as const, icon: ArrowUpFromLine, label: t.withdraw, color: "bg-chart-2" },
    { id: "transfer" as const, icon: Repeat, label: t.transfer, color: "bg-chart-3" },
    { id: "pay" as const, icon: CreditCard, label: t.pay, color: "bg-chart-4" },
  ]

  return (
    <div className="grid grid-cols-4 gap-3">
      {actions.map((action) => (
        <Button
          key={action.id}
          variant="ghost"
          className="flex flex-col items-center gap-2 h-auto py-4 hover:bg-muted"
          onClick={() => onActionClick(action.id)}
        >
          <div className={`${action.color} w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm`}>
            <action.icon className="h-5 w-5 text-white" />
          </div>
          <span className="text-xs font-medium">{action.label}</span>
        </Button>
      ))}
    </div>
  )
}

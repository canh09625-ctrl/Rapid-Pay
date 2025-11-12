"use client"

import { ArrowDownLeft, ArrowUpRight, ShoppingBag, Zap } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/lib/language-context"

const transactions = [
  {
    id: 1,
    type: "received",
    title: "Received from John",
    date: "Today, 2:30 PM",
    amount: "+45.50 π",
    usd: "+$148.21",
    icon: ArrowDownLeft,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    id: 2,
    type: "payment",
    title: "Shopping Payment",
    date: "Today, 10:15 AM",
    amount: "-23.80 π",
    usd: "-$77.50",
    icon: ShoppingBag,
    color: "text-destructive",
    bg: "bg-destructive/10",
  },
  {
    id: 3,
    type: "bill",
    title: "Electricity Bill",
    date: "Yesterday, 4:20 PM",
    amount: "-15.20 π",
    usd: "-$49.50",
    icon: Zap,
    color: "text-chart-4",
    bg: "bg-chart-4/10",
  },
  {
    id: 4,
    type: "sent",
    title: "Sent to Maria",
    date: "Yesterday, 11:05 AM",
    amount: "-60.00 π",
    usd: "-$195.50",
    icon: ArrowUpRight,
    color: "text-muted-foreground",
    bg: "bg-muted",
  },
]

export function TransactionsList() {
  const { t } = useLanguage()

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-lg">{t.recentTransactions}</h3>
        <button className="text-sm text-primary font-medium">{t.viewAll}</button>
      </div>

      <div className="space-y-2">
        {transactions.map((transaction) => (
          <Card key={transaction.id} className="hover:shadow-sm transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div
                  className={`${transaction.bg} w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0`}
                >
                  <transaction.icon className={`h-5 w-5 ${transaction.color}`} />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm">{transaction.title}</p>
                  <p className="text-xs text-muted-foreground">{transaction.date}</p>
                </div>

                <div className="text-right">
                  <p
                    className={`font-semibold text-sm ${transaction.amount.startsWith("+") ? "text-primary" : "text-foreground"}`}
                  >
                    {transaction.amount}
                  </p>
                  <p className="text-xs text-muted-foreground">{transaction.usd}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

"use client"

import { Zap, Gamepad2, Smartphone, Building2, ShoppingBag, MoreHorizontal } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/lib/language-context"

interface ServicesGridProps {
  onServiceClick: (service: string) => void
}

export function ServicesGrid({ onServiceClick }: ServicesGridProps) {
  const { t } = useLanguage()

  const services = [
    { icon: Zap, label: t.electricity, color: "text-chart-4" },
    { icon: Gamepad2, label: t.gameCards, color: "text-chart-3" },
    { icon: Smartphone, label: t.topUp, color: "text-primary" },
    { icon: Building2, label: t.bankLink, color: "text-chart-2" },
    { icon: ShoppingBag, label: t.shopping, color: "text-destructive" },
    { icon: MoreHorizontal, label: t.more, color: "text-muted-foreground" },
  ]

  return (
    <div>
      <h3 className="font-semibold text-lg mb-4">{t.services}</h3>
      <div className="grid grid-cols-3 gap-3">
        {services.map((service) => (
          <Card
            key={service.label}
            className="hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => onServiceClick(service.label)}
          >
            <CardContent className="p-4 flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                <service.icon className={`h-6 w-6 ${service.color}`} />
              </div>
              <span className="text-xs font-medium text-center leading-tight">{service.label}</span>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

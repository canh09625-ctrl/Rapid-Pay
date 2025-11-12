"use client"

import { useState, useEffect } from "react"
import { Eye, EyeOff, TrendingUp, TrendingDown, RefreshCw } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"
import { OKXPriceService, type PiPrice } from "@/lib/okx-api"

export function BalanceCard() {
  const [showBalance, setShowBalance] = useState(true)
  const { t } = useLanguage()
  const [piBalance] = useState(1234.56)
  const [piPrice, setPiPrice] = useState<PiPrice | null>(null)
  const [isRefreshing, setIsRefreshing] = useState(false)

  useEffect(() => {
    const priceService = OKXPriceService.getInstance()

    priceService.startPriceUpdates((price) => {
      setPiPrice(price)
    }, 30000) // Update every 30 seconds

    return () => {
      priceService.stopPriceUpdates()
    }
  }, [])

  const handleRefreshPrice = async () => {
    setIsRefreshing(true)
    const priceService = OKXPriceService.getInstance()
    const price = await priceService.fetchPiPrice()
    if (price) setPiPrice(price)
    setTimeout(() => setIsRefreshing(false), 500)
  }

  const usdBalance = piPrice ? piBalance * piPrice.usd : 0
  const vndBalance = piPrice ? piBalance * piPrice.vnd : 0
  const change24h = piPrice?.change24h ?? 0

  return (
    <Card className="bg-gradient-to-br from-primary to-primary/80 border-0 shadow-lg">
      <CardContent className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-primary-foreground/80 text-sm font-medium">{t.balance}</p>
            <div className="flex items-baseline gap-2 mt-1">
              {showBalance ? (
                <>
                  <h2 className="text-3xl font-bold text-primary-foreground">{piBalance.toFixed(2)}</h2>
                  <span className="text-primary-foreground/90 text-lg font-semibold">π</span>
                </>
              ) : (
                <h2 className="text-3xl font-bold text-primary-foreground">••••••</h2>
              )}
            </div>
            {piPrice && showBalance && (
              <p className="text-primary-foreground/70 text-xs mt-1">
                1π = ${piPrice.usd.toFixed(4)} | ₫{piPrice.vnd.toLocaleString()}
              </p>
            )}
          </div>

          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleRefreshPrice}
              disabled={isRefreshing}
              className="text-primary-foreground hover:bg-primary-foreground/10"
            >
              <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowBalance(!showBalance)}
              className="text-primary-foreground hover:bg-primary-foreground/10"
            >
              {showBalance ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-4 pt-2 border-t border-primary-foreground/20">
          <div className="flex-1">
            <p className="text-primary-foreground/70 text-xs">USD</p>
            {showBalance ? (
              <p className="text-primary-foreground font-semibold text-lg">
                ${usdBalance.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            ) : (
              <p className="text-primary-foreground font-semibold">••••••</p>
            )}
          </div>

          <div className="flex-1">
            <p className="text-primary-foreground/70 text-xs">VND</p>
            {showBalance ? (
              <p className="text-primary-foreground font-semibold text-lg">₫{(vndBalance / 1000).toFixed(0)}K</p>
            ) : (
              <p className="text-primary-foreground font-semibold">••••••</p>
            )}
          </div>

          <div
            className={`flex items-center gap-1 px-3 py-1 rounded-full ${change24h >= 0 ? "bg-green-500/20" : "bg-red-500/20"}`}
          >
            {change24h >= 0 ? (
              <TrendingUp className="h-3 w-3 text-primary-foreground" />
            ) : (
              <TrendingDown className="h-3 w-3 text-primary-foreground" />
            )}
            <span className="text-primary-foreground text-xs font-semibold">
              {change24h >= 0 ? "+" : ""}
              {change24h.toFixed(2)}%
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

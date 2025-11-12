"use client"

import { useState } from "react"
import { Building2, ChevronRight, Plus } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useLanguage } from "@/lib/language-context"

const vietnameseBanks = [
  {
    id: "agribank",
    name: "Agribank",
    fullName: "Vietnam Bank for Agriculture and Rural Development",
    logo: "🏦",
    color: "bg-green-500",
  },
  { id: "mbbank", name: "MB Bank", fullName: "Military Commercial Joint Stock Bank", logo: "🏦", color: "bg-blue-500" },
  {
    id: "vcb",
    name: "Vietcombank",
    fullName: "Joint Stock Commercial Bank for Foreign Trade of Vietnam",
    logo: "🏦",
    color: "bg-emerald-500",
  },
  { id: "ocb", name: "OCB", fullName: "Orient Commercial Joint Stock Bank", logo: "🏦", color: "bg-orange-500" },
  {
    id: "techcombank",
    name: "Techcombank",
    fullName: "Vietnam Technological and Commercial Joint Stock Bank",
    logo: "🏦",
    color: "bg-red-500",
  },
  {
    id: "vietinbank",
    name: "VietinBank",
    fullName: "Vietnam Joint Stock Commercial Bank for Industry and Trade",
    logo: "🏦",
    color: "bg-blue-600",
  },
  { id: "acb", name: "ACB", fullName: "Asia Commercial Joint Stock Bank", logo: "🏦", color: "bg-purple-500" },
  {
    id: "tpbank",
    name: "TPBank",
    fullName: "Tien Phong Commercial Joint Stock Bank",
    logo: "🏦",
    color: "bg-yellow-500",
  },
]

const eWallets = [
  { id: "momo", name: "MoMo", fullName: "M_Service JSC", logo: "💰", color: "bg-pink-500" },
  { id: "zalopay", name: "ZaloPay", fullName: "VNG Corporation", logo: "💳", color: "bg-blue-400" },
  { id: "vnpay", name: "VNPay", fullName: "Vietnam Payment Solution JSC", logo: "💵", color: "bg-blue-600" },
]

const internationalPayments = [
  { id: "visa", name: "Visa", logo: "💳", color: "bg-blue-700" },
  { id: "mastercard", name: "Mastercard", logo: "💳", color: "bg-red-600" },
  { id: "paypal", name: "PayPal", logo: "💸", color: "bg-blue-500" },
  { id: "stripe", name: "Stripe", logo: "💵", color: "bg-purple-600" },
]

export function BankConnections() {
  const { t } = useLanguage()
  const [connectedBanks, setConnectedBanks] = useState<string[]>(["mbbank"])

  const handleConnect = (bankId: string) => {
    if (connectedBanks.includes(bankId)) {
      setConnectedBanks(connectedBanks.filter((id) => id !== bankId))
    } else {
      setConnectedBanks([...connectedBanks, bankId])
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-lg">{t.connectedBanks}</h3>
        <Dialog>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-2">
              <Plus className="h-4 w-4" />
              {t.linkNewBank}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{t.linkNewBank}</DialogTitle>
            </DialogHeader>

            <div className="space-y-6 py-4">
              {/* Vietnamese Banks */}
              <div>
                <h4 className="font-semibold mb-3 text-sm">{t.vietnameseBanks}</h4>
                <div className="space-y-2">
                  {vietnameseBanks.map((bank) => (
                    <Card
                      key={bank.id}
                      className="cursor-pointer hover:shadow-md transition-shadow"
                      onClick={() => handleConnect(bank.id)}
                    >
                      <CardContent className="p-3 flex items-center gap-3">
                        <div
                          className={`${bank.color} w-10 h-10 rounded-lg flex items-center justify-center text-2xl flex-shrink-0`}
                        >
                          {bank.logo}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm">{bank.name}</p>
                          <p className="text-xs text-muted-foreground truncate">{bank.fullName}</p>
                        </div>
                        {connectedBanks.includes(bank.id) && (
                          <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-primary-foreground text-xs">✓</span>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* E-Wallets */}
              <div>
                <h4 className="font-semibold mb-3 text-sm">{t.eWallets}</h4>
                <div className="space-y-2">
                  {eWallets.map((wallet) => (
                    <Card
                      key={wallet.id}
                      className="cursor-pointer hover:shadow-md transition-shadow"
                      onClick={() => handleConnect(wallet.id)}
                    >
                      <CardContent className="p-3 flex items-center gap-3">
                        <div
                          className={`${wallet.color} w-10 h-10 rounded-lg flex items-center justify-center text-2xl flex-shrink-0`}
                        >
                          {wallet.logo}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm">{wallet.name}</p>
                          <p className="text-xs text-muted-foreground truncate">{wallet.fullName}</p>
                        </div>
                        {connectedBanks.includes(wallet.id) && (
                          <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-primary-foreground text-xs">✓</span>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* International Payments */}
              <div>
                <h4 className="font-semibold mb-3 text-sm">{t.internationalPayments}</h4>
                <div className="space-y-2">
                  {internationalPayments.map((payment) => (
                    <Card
                      key={payment.id}
                      className="cursor-pointer hover:shadow-md transition-shadow"
                      onClick={() => handleConnect(payment.id)}
                    >
                      <CardContent className="p-3 flex items-center gap-3">
                        <div
                          className={`${payment.color} w-10 h-10 rounded-lg flex items-center justify-center text-2xl flex-shrink-0`}
                        >
                          {payment.logo}
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-sm">{payment.name}</p>
                        </div>
                        {connectedBanks.includes(payment.id) && (
                          <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-primary-foreground text-xs">✓</span>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Display connected banks */}
      <div className="space-y-2">
        {connectedBanks.length > 0 ? (
          connectedBanks.map((bankId) => {
            const bank = [...vietnameseBanks, ...eWallets, ...internationalPayments].find((b) => b.id === bankId)
            if (!bank) return null

            return (
              <Card key={bankId} className="hover:shadow-sm transition-shadow">
                <CardContent className="p-4 flex items-center gap-3">
                  <div
                    className={`${bank.color} w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0`}
                  >
                    {bank.logo}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm">{bank.name}</p>
                    {"fullName" in bank && <p className="text-xs text-muted-foreground truncate">{bank.fullName}</p>}
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                </CardContent>
              </Card>
            )
          })
        ) : (
          <Card className="border-dashed">
            <CardContent className="p-8 text-center">
              <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">No banks connected yet</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { WalletHeader } from "@/components/wallet-header"
import { BalanceCard } from "@/components/balance-card"
import { QuickActions } from "@/components/quick-actions"
import { ServicesGrid } from "@/components/services-grid"
import { TransactionsList } from "@/components/transactions-list"
import { BottomNav } from "@/components/bottom-nav"
import { BankConnections } from "@/components/bank-connections"
import { ProfileDialog } from "@/components/profile-dialog"
import { ActionDialog } from "@/components/action-dialogs"
import { ServiceDialog } from "@/components/service-dialog"
import { PiNetworkService, type PiUser } from "@/lib/pi-network"
import { useLanguage } from "@/lib/language-context"

export default function HomePage() {
  const { t } = useLanguage()
  const [currentTab, setCurrentTab] = useState("home")
  const [userAvatar, setUserAvatar] = useState("/placeholder.svg?height=100&width=100")
  const [profileDialogOpen, setProfileDialogOpen] = useState(false)

  const [actionDialogType, setActionDialogType] = useState<"deposit" | "withdraw" | "transfer" | "pay" | null>(null)
  const [actionDialogOpen, setActionDialogOpen] = useState(false)

  const [selectedService, setSelectedService] = useState<string | null>(null)
  const [serviceDialogOpen, setServiceDialogOpen] = useState(false)

  const [piUser, setPiUser] = useState<PiUser | null>(null)

  useEffect(() => {
    const authenticateWithPi = async () => {
      try {
        const piService = PiNetworkService.getInstance()
        await piService.initialize(true) // true = sandbox mode for development

        // No password input required - uses secure Pi SDK authorization flow
        const authenticatedUser = await piService.authenticate()
        if (authenticatedUser) {
          console.log("[v0] Pi user authenticated via secure authorization:", authenticatedUser)
          setPiUser(authenticatedUser)
        }
      } catch (error) {
        console.error("[v0] Pi authentication error:", error)
        // Silently fail, app continues to work
      }
    }

    authenticateWithPi()
  }, [])

  const handleActionClick = (action: "deposit" | "withdraw" | "transfer" | "pay") => {
    console.log("[v0] Action clicked:", action)
    setActionDialogType(action)
    setActionDialogOpen(true)
  }

  const handleServiceClick = (service: string) => {
    console.log("[v0] Service clicked:", service)
    setSelectedService(service)
    setServiceDialogOpen(true)
  }

  const handleAvatarChange = (newAvatar: string) => {
    console.log("[v0] Avatar changed to:", newAvatar)
    setUserAvatar(newAvatar)
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <WalletHeader piUser={piUser} />

      <main className="px-4 py-6 space-y-6 max-w-md mx-auto">
        <BalanceCard />
        <QuickActions onActionClick={handleActionClick} />
        <ServicesGrid onServiceClick={handleServiceClick} />
        <BankConnections />
        <TransactionsList />
      </main>

      <BottomNav
        currentTab={currentTab}
        onTabChange={setCurrentTab}
        onProfileClick={() => setProfileDialogOpen(true)}
      />

      <ProfileDialog
        open={profileDialogOpen}
        onOpenChange={setProfileDialogOpen}
        currentAvatar={userAvatar}
        onAvatarChange={handleAvatarChange}
        piUser={piUser}
      />

      <ActionDialog type={actionDialogType} open={actionDialogOpen} onOpenChange={setActionDialogOpen} />

      <ServiceDialog service={selectedService} open={serviceDialogOpen} onOpenChange={setServiceDialogOpen} />
    </div>
  )
}

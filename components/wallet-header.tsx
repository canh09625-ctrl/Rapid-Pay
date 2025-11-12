"use client"

import { Bell, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useLanguage } from "@/lib/language-context"
import { type Language, languageNames } from "@/lib/translations"
import type { PiUser } from "@/lib/pi-network"
import { NetworkSwitcher } from "./network-switcher"
import { PiAuthInfo } from "./pi-auth-info"

interface WalletHeaderProps {
  piUser?: PiUser | null
}

export function WalletHeader({ piUser }: WalletHeaderProps) {
  const { language, setLanguage, t } = useLanguage()

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border px-4 py-3">
      <div className="flex items-center justify-between max-w-md mx-auto">
        <NetworkSwitcher />

        <div className="flex items-center gap-2">
          <PiAuthInfo />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Globe className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {(Object.keys(languageNames) as Language[]).map((lang) => (
                <DropdownMenuItem
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={language === lang ? "bg-accent" : ""}
                >
                  {languageNames[lang]}
                  {language === lang && " ✓"}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="ghost" size="icon" className="h-9 w-9 relative">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
          </Button>
        </div>
      </div>
    </header>
  )
}

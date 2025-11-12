"use client"

import { Shield, Lock, CheckCircle, Info } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

export function PiAuthInfo() {
  const { t } = useLanguage()

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-2">
          <Info className="h-4 w-4" />
          <span className="text-xs">{t.securityInfo}</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            {t.piSecurityTitle}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Authorization instead of Login */}
          <div className="space-y-2">
            <div className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Lock className="h-4 w-4 text-primary" />
              </div>
              <div className="space-y-1">
                <h4 className="font-semibold text-sm">{t.authorizationNotLogin}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{t.authorizationDesc}</p>
              </div>
            </div>
          </div>

          {/* Pi Browser Authentication */}
          <div className="space-y-2">
            <div className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Shield className="h-4 w-4 text-blue-600" />
              </div>
              <div className="space-y-1">
                <h4 className="font-semibold text-sm">{t.piBrowserAuth}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{t.piBrowserAuthDesc}</p>
              </div>
            </div>
          </div>

          {/* Authorization Mechanism */}
          <div className="space-y-2">
            <div className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-full bg-green-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <CheckCircle className="h-4 w-4 text-green-600" />
              </div>
              <div className="space-y-1">
                <h4 className="font-semibold text-sm">{t.authMechanism}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{t.authMechanismDesc}</p>
              </div>
            </div>
          </div>

          {/* Pi System Consent Screen */}
          <div className="space-y-2">
            <div className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-full bg-purple-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Info className="h-4 w-4 text-purple-600" />
              </div>
              <div className="space-y-1">
                <h4 className="font-semibold text-sm">{t.consentScreen}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{t.consentScreenDesc}</p>
              </div>
            </div>
          </div>

          {/* What this app NEVER does */}
          <div className="bg-red-50 dark:bg-red-950/20 p-3 rounded-lg space-y-2">
            <h4 className="font-semibold text-sm text-red-900 dark:text-red-100 flex items-center gap-2">
              <Lock className="h-4 w-4" />
              {t.appNeverDoes}
            </h4>
            <ul className="space-y-1 text-xs text-red-700 dark:text-red-300">
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>{t.neverPassword}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>{t.neverPrivateKeys}</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1">•</span>
                <span>{t.neverAccessWallet}</span>
              </li>
            </ul>
          </div>

          {/* Verified by Pi Core Team */}
          <div className="bg-primary/10 p-3 rounded-lg">
            <p className="text-xs text-center font-medium">
              <Shield className="h-4 w-4 inline mr-1" />
              {t.verifiedByPi}
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

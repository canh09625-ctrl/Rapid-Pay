"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useLanguage } from "@/lib/language-context"

interface ServiceDialogProps {
  service: string | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ServiceDialog({ service, open, onOpenChange }: ServiceDialogProps) {
  const { t } = useLanguage()
  const [accountNumber, setAccountNumber] = useState("")
  const [amount, setAmount] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Service payment:", { service, accountNumber, amount })
    alert(`${service} Payment\nAccount: ${accountNumber}\nAmount: ${amount} Pi`)
    onOpenChange(false)
    setAccountNumber("")
    setAmount("")
  }

  if (!service) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>{service}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="account">
              {service.includes("Bill") || service.includes("Electricity")
                ? t.accountNumber || "Account Number"
                : service.includes("Phone")
                  ? t.phoneNumber || "Phone Number"
                  : t.accountId || "Account ID"}
            </Label>
            <Input
              id="account"
              placeholder={service.includes("Phone") ? "Enter phone number" : "Enter account number"}
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount">{t.amount || "Amount"} (Pi)</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          <div className="flex gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
              {t.cancel || "Cancel"}
            </Button>
            <Button type="submit" className="flex-1">
              {t.payNow || "Pay Now"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

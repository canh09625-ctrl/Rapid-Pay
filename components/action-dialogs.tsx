"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useLanguage } from "@/lib/language-context"
import { PiNetworkService } from "@/lib/pi-network"
import { AlertCircle, CheckCircle2, Loader2, Wallet } from "lucide-react"

interface ActionDialogProps {
  type: "deposit" | "withdraw" | "transfer" | "pay" | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ActionDialog({ type, open, onOpenChange }: ActionDialogProps) {
  const { t } = useLanguage()
  const [amount, setAmount] = useState("")
  const [recipient, setRecipient] = useState("")
  const [note, setNote] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [transactionStatus, setTransactionStatus] = useState<
    "idle" | "pending" | "approved" | "completed" | "cancelled"
  >("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!amount || Number.parseFloat(amount) <= 0) {
      alert("Please enter a valid amount")
      return
    }

    setIsProcessing(true)
    setTransactionStatus("pending")

    try {
      const piService = PiNetworkService.getInstance()

      // Create payment memo based on transaction type
      let memo = ""
      if (type === "transfer") {
        memo = `Transfer to ${recipient}`
      } else if (type === "pay") {
        memo = `Payment to ${recipient}`
      } else if (type === "withdraw") {
        memo = "Withdrawal from Rapid Pay"
      } else if (type === "deposit") {
        memo = "Deposit to Rapid Pay"
      }

      if (note) {
        memo += ` - ${note}`
      }

      console.log("[v0] Initiating Pi Network payment:", {
        type,
        amount: Number.parseFloat(amount),
        memo,
        recipient,
      })

      await piService.createPayment(Number.parseFloat(amount), memo, {
        type,
        recipient,
        timestamp: new Date().toISOString(),
      })

      // Transaction will be handled by Pi Wallet callbacks
      setTransactionStatus("approved")

      setTimeout(() => {
        setTransactionStatus("completed")
        setTimeout(() => {
          onOpenChange(false)
          resetForm()
        }, 2000)
      }, 1500)
    } catch (error) {
      console.error("[v0] Transaction error:", error)
      setTransactionStatus("cancelled")
      setTimeout(() => {
        resetForm()
      }, 2000)
    }
  }

  const resetForm = () => {
    setAmount("")
    setRecipient("")
    setNote("")
    setIsProcessing(false)
    setTransactionStatus("idle")
  }

  if (!type) return null

  const titles = {
    deposit: t.deposit,
    withdraw: t.withdraw,
    transfer: t.transfer,
    pay: t.pay,
  }

  if (transactionStatus === "pending") {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-sm">
          <div className="flex flex-col items-center justify-center py-8 space-y-4">
            <div className="relative">
              <Wallet className="h-16 w-16 text-primary" />
              <div className="absolute -bottom-1 -right-1 h-6 w-6 bg-primary rounded-full flex items-center justify-center">
                <Loader2 className="h-4 w-4 text-white animate-spin" />
              </div>
            </div>
            <div className="text-center space-y-2">
              <h3 className="font-semibold text-lg">{t.transactionPending}</h3>
              <p className="text-sm text-muted-foreground">{t.approveInWallet}</p>
              <p className="text-xs text-muted-foreground mt-2">{t.waitingForApproval}</p>
            </div>
            <div className="bg-muted/50 p-4 rounded-lg w-full space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t.amount}:</span>
                <span className="font-semibold">{amount} Pi</span>
              </div>
              {recipient && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{type === "pay" ? t.merchant : t.recipient}:</span>
                  <span className="font-semibold">{recipient}</span>
                </div>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  if (transactionStatus === "approved") {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-sm">
          <div className="flex flex-col items-center justify-center py-8 space-y-4">
            <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle2 className="h-10 w-10 text-green-600" />
            </div>
            <div className="text-center space-y-2">
              <h3 className="font-semibold text-lg">{t.transactionApproved}</h3>
              <p className="text-sm text-muted-foreground">Processing transaction...</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  if (transactionStatus === "completed") {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-sm">
          <div className="flex flex-col items-center justify-center py-8 space-y-4">
            <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle2 className="h-10 w-10 text-green-600" />
            </div>
            <div className="text-center space-y-2">
              <h3 className="font-semibold text-lg">{t.transactionCompleted}</h3>
              <p className="text-sm text-muted-foreground">Your transaction was successful</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  if (transactionStatus === "cancelled") {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-sm">
          <div className="flex flex-col items-center justify-center py-8 space-y-4">
            <div className="h-16 w-16 bg-red-100 rounded-full flex items-center justify-center">
              <AlertCircle className="h-10 w-10 text-red-600" />
            </div>
            <div className="text-center space-y-2">
              <h3 className="font-semibold text-lg">{t.transactionCancelled}</h3>
              <p className="text-sm text-muted-foreground">Transaction was not completed</p>
            </div>
            <Button onClick={() => onOpenChange(false)} variant="outline">
              {t.cancel}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>{titles[type]}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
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

          {(type === "transfer" || type === "pay") && (
            <div className="space-y-2">
              <Label htmlFor="recipient">
                {type === "transfer" ? t.recipient || "Recipient" : t.merchant || "Merchant"}
              </Label>
              <Input
                id="recipient"
                placeholder={type === "transfer" ? "Enter Pi username" : "Enter merchant name"}
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                required
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="note">
              {t.note || "Note"} ({t.optional || "Optional"})
            </Label>
            <Input
              id="note"
              placeholder={t.addNote || "Add a note..."}
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <div className="bg-blue-50 dark:bg-blue-950/20 p-3 rounded-lg space-y-1">
            <div className="flex items-start gap-2">
              <Wallet className="h-4 w-4 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
              <div className="space-y-1">
                <p className="text-xs font-medium text-blue-900 dark:text-blue-100">{t.piWalletSign}</p>
                <p className="text-xs text-blue-700 dark:text-blue-300">{t.transactionSigning}</p>
              </div>
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                onOpenChange(false)
                resetForm()
              }}
              className="flex-1"
              disabled={isProcessing}
            >
              {t.cancel || "Cancel"}
            </Button>
            <Button type="submit" className="flex-1" disabled={isProcessing}>
              {isProcessing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  {t.loading}
                </>
              ) : (
                t.confirm || "Confirm"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

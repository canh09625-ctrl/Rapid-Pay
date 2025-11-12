// Pi Network SDK Integration
export interface PiUser {
  uid: string
  username: string
  accessToken: string
}

export interface PiPayment {
  identifier: string
  user_uid: string
  amount: number
  memo: string
  metadata: Record<string, unknown>
  from_address: string
  to_address: string
  direction: string
  created_at: string
  network: string
  status: {
    developer_approved: boolean
    transaction_verified: boolean
    developer_completed: boolean
    cancelled: boolean
    user_cancelled: boolean
  }
  transaction: {
    txid: string
    verified: boolean
    _link: string
  }
}

declare global {
  interface Window {
    Pi?: {
      init: (config: { version: string; sandbox?: boolean }) => void
      authenticate: (
        scopes: string[],
        onIncompletePaymentFound: (payment: PiPayment) => void,
      ) => Promise<{ accessToken: string; user: PiUser }>
      createPayment: (
        paymentData: {
          amount: number
          memo: string
          metadata: Record<string, unknown>
        },
        callbacks: {
          onReadyForServerApproval: (paymentId: string) => void
          onReadyForServerCompletion: (paymentId: string, txid: string) => void
          onCancel: (paymentId: string) => void
          onError: (error: Error, payment?: PiPayment) => void
        },
      ) => void
      openShareDialog: (title: string, message: string) => void
    }
  }
}

export class PiNetworkService {
  private static instance: PiNetworkService
  private user: PiUser | null = null
  private isInitialized = false

  private constructor() {}

  static getInstance(): PiNetworkService {
    if (!PiNetworkService.instance) {
      PiNetworkService.instance = new PiNetworkService()
    }
    return PiNetworkService.instance
  }

  async initialize(sandbox = true): Promise<void> {
    if (this.isInitialized) return

    return new Promise((resolve) => {
      // Load Pi SDK script
      const script = document.createElement("script")
      script.src = "https://sdk.minepi.com/pi-sdk.js"
      script.async = true
      script.onload = () => {
        if (window.Pi) {
          window.Pi.init({ version: "2.0", sandbox })
          this.isInitialized = true
          console.log("[v0] Pi Network SDK initialized")
          resolve()
        }
      }
      document.head.appendChild(script)
    })
  }

  async authenticate(): Promise<PiUser | null> {
    if (!this.isInitialized || !window.Pi) {
      console.error("[v0] Pi SDK not initialized")
      return null
    }

    try {
      const scopes = ["username", "payments"]
      const authResult = await window.Pi.authenticate(scopes, (payment) => {
        console.log("[v0] Incomplete payment found:", payment)
      })

      this.user = authResult.user
      console.log("[v0] Pi user authenticated:", this.user)
      return this.user
    } catch (error) {
      console.error("[v0] Pi authentication error:", error)
      return null
    }
  }

  async createPayment(amount: number, memo: string, metadata: Record<string, unknown> = {}): Promise<void> {
    if (!this.isInitialized || !window.Pi) {
      console.error("[v0] Pi SDK not initialized")
      return
    }

    const paymentData = { amount, memo, metadata }

    window.Pi.createPayment(paymentData, {
      onReadyForServerApproval: (paymentId) => {
        console.log("[v0] Payment ready for approval:", paymentId)
        // Here you would verify the payment on your backend
      },
      onReadyForServerCompletion: (paymentId, txid) => {
        console.log("[v0] Payment ready for completion:", paymentId, txid)
        // Here you would complete the payment on your backend
      },
      onCancel: (paymentId) => {
        console.log("[v0] Payment cancelled:", paymentId)
      },
      onError: (error, payment) => {
        console.error("[v0] Payment error:", error, payment)
      },
    })
  }

  getUser(): PiUser | null {
    return this.user
  }

  isAuthenticated(): boolean {
    return this.user !== null
  }
}

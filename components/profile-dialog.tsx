"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useLanguage } from "@/lib/language-context"
import { ChevronRight, User, Shield, Bell, LogOut } from "lucide-react"
import type { PiUser } from "@/lib/pi-network"

interface ProfileDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentAvatar: string
  onAvatarChange: (avatar: string) => void
  piUser?: PiUser | null
}

export function ProfileDialog({ open, onOpenChange, currentAvatar, onAvatarChange, piUser }: ProfileDialogProps) {
  const { t } = useLanguage()
  const [activeSection, setActiveSection] = useState<"menu" | "personal" | "security" | "notifications" | "avatar">(
    "menu",
  )
  const [selectedAvatar, setSelectedAvatar] = useState(currentAvatar)

  // Personal info state
  const [personalInfo, setPersonalInfo] = useState({
    fullName: "John Doe",
    email: "john.doe@example.com",
    phone: "+84 123 456 789",
    dateOfBirth: "1990-01-01",
    address: "Ho Chi Minh City, Vietnam",
  })

  // Security settings state
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorEnabled: false,
    biometricEnabled: true,
    pinCode: "******",
  })

  // Notification settings state
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    transactionAlerts: true,
    securityAlerts: true,
    promotions: false,
  })

  const avatarOptions = [
    "/placeholder.svg?height=100&width=100",
    "/placeholder.svg?height=100&width=100",
    "/placeholder.svg?height=100&width=100",
    "/placeholder.svg?height=100&width=100",
    "/placeholder.svg?height=100&width=100",
    "/placeholder.svg?height=100&width=100",
    "/placeholder.svg?height=100&width=100",
    "/placeholder.svg?height=100&width=100",
  ]

  const handleAvatarSave = () => {
    onAvatarChange(selectedAvatar)
    setActiveSection("menu")
  }

  const handlePersonalInfoUpdate = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Personal info updated:", personalInfo)
    setActiveSection("menu")
  }

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault()
    const formData = new FormData(e.target as HTMLFormElement)
    console.log("[v0] Password change requested")
    // Here you would handle password change logic
    setActiveSection("menu")
  }

  const handlePinChange = (e: React.FormEvent) => {
    e.preventDefault()
    const formData = new FormData(e.target as HTMLFormElement)
    console.log("[v0] PIN change requested")
    setActiveSection("menu")
  }

  const toggle2FA = () => {
    setSecuritySettings((prev) => ({ ...prev, twoFactorEnabled: !prev.twoFactorEnabled }))
    console.log("[v0] 2FA toggled:", !securitySettings.twoFactorEnabled)
  }

  const toggleBiometric = () => {
    setSecuritySettings((prev) => ({ ...prev, biometricEnabled: !prev.biometricEnabled }))
    console.log("[v0] Biometric toggled:", !securitySettings.biometricEnabled)
  }

  const handleLogout = () => {
    console.log("[v0] User logout requested")
    onOpenChange(false)
  }

  // Main menu view
  if (activeSection === "menu") {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-sm max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{t.profile}</DialogTitle>
          </DialogHeader>

          {/* Profile header with avatar */}
          <div className="flex flex-col items-center gap-3 py-4 border-b">
            <button
              onClick={() => setActiveSection("avatar")}
              className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-primary"
            >
              <img src={currentAvatar || "/placeholder.svg"} alt="Avatar" className="w-full h-full object-cover" />
            </button>
            <div className="text-center">
              <p className="font-semibold">{personalInfo.fullName}</p>
              <p className="text-sm text-muted-foreground">{personalInfo.email}</p>
              {piUser && (
                <div className="mt-2 flex items-center justify-center gap-2 px-3 py-1 bg-primary/10 rounded-full">
                  <svg className="h-4 w-4 text-primary" viewBox="0 0 24 24" fill="currentColor">
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                  <span className="text-xs font-medium">@{piUser.username}</span>
                </div>
              )}
            </div>
          </div>

          {/* Menu sections */}
          <div className="space-y-1">
            <button
              onClick={() => setActiveSection("personal")}
              className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors"
            >
              <User className="w-5 h-5 text-primary" />
              <span className="flex-1 text-left">{t.personalInfo}</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>

            <button
              onClick={() => setActiveSection("security")}
              className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors"
            >
              <Shield className="w-5 h-5 text-primary" />
              <span className="flex-1 text-left">{t.securitySettings}</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>

            <button
              onClick={() => setActiveSection("notifications")}
              className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors"
            >
              <Bell className="w-5 h-5 text-primary" />
              <span className="flex-1 text-left">{t.notifications}</span>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>

            <div className="border-t pt-1 mt-2">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors text-red-500"
              >
                <LogOut className="w-5 h-5" />
                <span className="flex-1 text-left">{t.logout}</span>
              </button>
            </div>
          </div>

          <div className="text-center text-xs text-muted-foreground border-t pt-4">
            <p>{t.version} 1.0.0</p>
            <p className="mt-1">Secured by Pi Core Team</p>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  // Avatar selection view
  if (activeSection === "avatar") {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>{t.changeAvatar}</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-4 gap-3 py-4">
            {avatarOptions.map((avatar, index) => (
              <button
                key={index}
                onClick={() => setSelectedAvatar(avatar)}
                className={`relative rounded-full overflow-hidden border-2 transition-all ${
                  selectedAvatar === avatar ? "border-primary scale-110" : "border-muted"
                }`}
              >
                <img
                  src={avatar || "/placeholder.svg"}
                  alt={`Avatar ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setActiveSection("menu")} className="flex-1">
              {t.cancel}
            </Button>
            <Button onClick={handleAvatarSave} className="flex-1">
              {t.save}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  // Personal info view
  if (activeSection === "personal") {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-sm max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{t.personalInfo}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handlePersonalInfoUpdate} className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">{t.fullName}</Label>
              <Input
                id="fullName"
                value={personalInfo.fullName}
                onChange={(e) => setPersonalInfo((prev) => ({ ...prev, fullName: e.target.value }))}
                placeholder={t.enterFullName}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">{t.email}</Label>
              <Input
                id="email"
                type="email"
                value={personalInfo.email}
                onChange={(e) => setPersonalInfo((prev) => ({ ...prev, email: e.target.value }))}
                placeholder={t.enterEmail}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">{t.phone}</Label>
              <Input
                id="phone"
                type="tel"
                value={personalInfo.phone}
                onChange={(e) => setPersonalInfo((prev) => ({ ...prev, phone: e.target.value }))}
                placeholder={t.enterPhone}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dateOfBirth">{t.dateOfBirth}</Label>
              <Input
                id="dateOfBirth"
                type="date"
                value={personalInfo.dateOfBirth}
                onChange={(e) => setPersonalInfo((prev) => ({ ...prev, dateOfBirth: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">{t.address}</Label>
              <Input
                id="address"
                value={personalInfo.address}
                onChange={(e) => setPersonalInfo((prev) => ({ ...prev, address: e.target.value }))}
                placeholder={t.enterAddress}
              />
            </div>

            <div className="flex gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setActiveSection("menu")} className="flex-1">
                {t.cancel}
              </Button>
              <Button type="submit" className="flex-1">
                {t.update}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    )
  }

  // Security settings view
  if (activeSection === "security") {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-sm max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{t.securitySettings}</DialogTitle>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Change Password Section */}
            <div className="space-y-3 pb-4 border-b">
              <h3 className="font-medium">{t.changePassword}</h3>
              <form onSubmit={handlePasswordChange} className="space-y-3">
                <Input type="password" name="currentPassword" placeholder={t.currentPassword} />
                <Input type="password" name="newPassword" placeholder={t.newPassword} />
                <Input type="password" name="confirmPassword" placeholder={t.confirmPassword} />
                <Button type="submit" className="w-full">
                  {t.update}
                </Button>
              </form>
            </div>

            {/* 2FA Section */}
            <div className="space-y-3 pb-4 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">{t.twoFactorAuth}</h3>
                  <p className="text-sm text-muted-foreground">{t.setup2FA}</p>
                </div>
                <Switch checked={securitySettings.twoFactorEnabled} onCheckedChange={toggle2FA} />
              </div>
              <p className="text-xs text-muted-foreground">
                {securitySettings.twoFactorEnabled ? t.enabled : t.disabled}
              </p>
            </div>

            {/* Biometric Section */}
            <div className="space-y-3 pb-4 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">{t.biometric}</h3>
                  <p className="text-sm text-muted-foreground">Face ID / Fingerprint</p>
                </div>
                <Switch checked={securitySettings.biometricEnabled} onCheckedChange={toggleBiometric} />
              </div>
            </div>

            {/* PIN Code Section */}
            <div className="space-y-3">
              <h3 className="font-medium">{t.pinCode}</h3>
              <p className="text-sm text-muted-foreground">{t.setupPin}</p>
              <form onSubmit={handlePinChange} className="space-y-3">
                <Input type="password" name="newPin" placeholder={t.enterPin} maxLength={6} />
                <Input type="password" name="confirmPin" placeholder={t.confirmPin} maxLength={6} />
                <Button type="submit" className="w-full">
                  {t.changePin}
                </Button>
              </form>
            </div>
          </div>

          <Button variant="outline" onClick={() => setActiveSection("menu")} className="w-full">
            {t.cancel}
          </Button>
        </DialogContent>
      </Dialog>
    )
  }

  // Notifications settings view
  if (activeSection === "notifications") {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-sm max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{t.notifications}</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="flex items-center justify-between py-3 border-b">
              <div>
                <h3 className="font-medium">{t.emailNotifications}</h3>
                <p className="text-sm text-muted-foreground">Receive updates via email</p>
              </div>
              <Switch
                checked={notificationSettings.emailNotifications}
                onCheckedChange={(checked) => {
                  setNotificationSettings((prev) => ({ ...prev, emailNotifications: checked }))
                  console.log("[v0] Email notifications:", checked)
                }}
              />
            </div>

            <div className="flex items-center justify-between py-3 border-b">
              <div>
                <h3 className="font-medium">{t.pushNotifications}</h3>
                <p className="text-sm text-muted-foreground">Receive push notifications</p>
              </div>
              <Switch
                checked={notificationSettings.pushNotifications}
                onCheckedChange={(checked) => {
                  setNotificationSettings((prev) => ({ ...prev, pushNotifications: checked }))
                  console.log("[v0] Push notifications:", checked)
                }}
              />
            </div>

            <div className="flex items-center justify-between py-3 border-b">
              <div>
                <h3 className="font-medium">{t.transactionAlerts}</h3>
                <p className="text-sm text-muted-foreground">Get notified of transactions</p>
              </div>
              <Switch
                checked={notificationSettings.transactionAlerts}
                onCheckedChange={(checked) => {
                  setNotificationSettings((prev) => ({ ...prev, transactionAlerts: checked }))
                  console.log("[v0] Transaction alerts:", checked)
                }}
              />
            </div>

            <div className="flex items-center justify-between py-3 border-b">
              <div>
                <h3 className="font-medium">{t.securityAlerts}</h3>
                <p className="text-sm text-muted-foreground">Security & login alerts</p>
              </div>
              <Switch
                checked={notificationSettings.securityAlerts}
                onCheckedChange={(checked) => {
                  setNotificationSettings((prev) => ({ ...prev, securityAlerts: checked }))
                  console.log("[v0] Security alerts:", checked)
                }}
              />
            </div>

            <div className="flex items-center justify-between py-3">
              <div>
                <h3 className="font-medium">{t.promotions}</h3>
                <p className="text-sm text-muted-foreground">Offers and promotions</p>
              </div>
              <Switch
                checked={notificationSettings.promotions}
                onCheckedChange={(checked) => {
                  setNotificationSettings((prev) => ({ ...prev, promotions: checked }))
                  console.log("[v0] Promotions:", checked)
                }}
              />
            </div>
          </div>

          <Button variant="outline" onClick={() => setActiveSection("menu")} className="w-full">
            {t.cancel}
          </Button>
        </DialogContent>
      </Dialog>
    )
  }

  return null
}

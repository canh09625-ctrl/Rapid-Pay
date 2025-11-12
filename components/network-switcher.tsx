"use client"

import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useState } from "react"

const networks = [
  { id: "pi", name: "Pi Network", icon: "π", color: "bg-purple-500" },
  { id: "btc", name: "Bitcoin", icon: "₿", color: "bg-orange-500" },
  { id: "bsc", name: "BSC", icon: "B", color: "bg-yellow-500" },
  { id: "sol", name: "Solana", icon: "S", color: "bg-gradient-to-r from-purple-400 to-pink-400" },
  { id: "trx", name: "Tron", icon: "T", color: "bg-red-500" },
  { id: "eth", name: "Ethereum", icon: "Ξ", color: "bg-blue-500" },
]

export function NetworkSwitcher() {
  const [selectedNetwork, setSelectedNetwork] = useState(networks[0])

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="h-10 px-3 gap-2 border-border/50 bg-transparent">
          <div
            className={`w-6 h-6 rounded-full ${selectedNetwork.color} flex items-center justify-center text-white text-xs font-bold`}
          >
            {selectedNetwork.icon}
          </div>
          <span className="font-medium text-sm">{selectedNetwork.name}</span>
          <ChevronDown className="h-4 w-4 opacity-50" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-48">
        {networks.map((network) => (
          <DropdownMenuItem
            key={network.id}
            onClick={() => {
              setSelectedNetwork(network)
              console.log("[v0] Network switched to:", network.name)
            }}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div
              className={`w-6 h-6 rounded-full ${network.color} flex items-center justify-center text-white text-xs font-bold`}
            >
              {network.icon}
            </div>
            <span>{network.name}</span>
            {selectedNetwork.id === network.id && <span className="ml-auto">✓</span>}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  Server,
  Plus,
  Search,
  MoreVertical,
  Wifi,
  WifiOff,
  Settings,
  Trash2,
  RefreshCw,
} from "lucide-react"

interface Device {
  id: string
  name: string
  hostname: string
  ip: string
  status: "online" | "offline"
  type: "server" | "router" | "switch" | "other"
  lastSeen: string
  os: string
  nginxVersion: string
}

const devices: Device[] = [
  {
    id: "1",
    name: "Production Server 1",
    hostname: "prod-srv-01",
    ip: "192.168.1.10",
    status: "online",
    type: "server",
    lastSeen: "Just now",
    os: "Ubuntu 22.04 LTS",
    nginxVersion: "1.24.0",
  },
  {
    id: "2",
    name: "Production Server 2",
    hostname: "prod-srv-02",
    ip: "192.168.1.11",
    status: "online",
    type: "server",
    lastSeen: "2 minutes ago",
    os: "Ubuntu 22.04 LTS",
    nginxVersion: "1.24.0",
  },
  {
    id: "3",
    name: "Staging Server",
    hostname: "stg-srv-01",
    ip: "192.168.1.20",
    status: "online",
    type: "server",
    lastSeen: "1 minute ago",
    os: "Debian 12",
    nginxVersion: "1.22.1",
  },
  {
    id: "4",
    name: "Development Server",
    hostname: "dev-srv-01",
    ip: "192.168.1.30",
    status: "offline",
    type: "server",
    lastSeen: "3 hours ago",
    os: "CentOS 9",
    nginxVersion: "1.20.2",
  },
  {
    id: "5",
    name: "Load Balancer",
    hostname: "lb-01",
    ip: "192.168.1.5",
    status: "online",
    type: "router",
    lastSeen: "Just now",
    os: "Ubuntu 20.04 LTS",
    nginxVersion: "1.24.0",
  },
]

export function DeviceInventory() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDevices, setSelectedDevices] = useState<string[]>([])

  const filteredDevices = devices.filter(
    (device) =>
      device.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      device.hostname.toLowerCase().includes(searchQuery.toLowerCase()) ||
      device.ip.includes(searchQuery)
  )

  const toggleDevice = (id: string) => {
    setSelectedDevices((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    )
  }

  const onlineCount = devices.filter((d) => d.status === "online").length
  const offlineCount = devices.filter((d) => d.status === "offline").length

  return (
    <div className="space-y-4">
      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Total Devices</span>
            <Server className="h-4 w-4 text-muted-foreground" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-card-foreground">{devices.length}</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Online</span>
            <Wifi className="h-4 w-4 text-success" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-success">{onlineCount}</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Offline</span>
            <WifiOff className="h-4 w-4 text-destructive" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-destructive">{offlineCount}</p>
        </div>
      </div>

      {/* Actions Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search devices..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-9 w-full rounded-md border border-input bg-background pl-10 pr-4 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring sm:w-64"
          />
        </div>
        <div className="flex items-center gap-2">
          <button className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            <Plus className="h-4 w-4" />
            Add Device
          </button>
          <button className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground">
            <RefreshCw className="h-4 w-4" />
            Sync All
          </button>
        </div>
      </div>

      {/* Device Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredDevices.map((device) => (
          <div
            key={device.id}
            className={cn(
              "rounded-lg border bg-card p-4 transition-colors",
              selectedDevices.includes(device.id)
                ? "border-primary"
                : "border-border hover:border-muted-foreground/30"
            )}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-md",
                    device.status === "online" ? "bg-success/10" : "bg-muted"
                  )}
                >
                  <Server
                    className={cn(
                      "h-5 w-5",
                      device.status === "online" ? "text-success" : "text-muted-foreground"
                    )}
                  />
                </div>
                <div>
                  <h3 className="font-medium text-card-foreground">{device.name}</h3>
                  <p className="text-xs text-muted-foreground">{device.hostname}</p>
                </div>
              </div>
              <button className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground">
                <MoreVertical className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">IP Address</span>
                <code className="rounded bg-muted px-2 py-0.5 text-xs">{device.ip}</code>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">OS</span>
                <span className="text-card-foreground">{device.os}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Nginx</span>
                <span className="text-card-foreground">{device.nginxVersion}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Status</span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium",
                    device.status === "online"
                      ? "bg-success/10 text-success"
                      : "bg-destructive/10 text-destructive"
                  )}
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      device.status === "online" ? "bg-success" : "bg-destructive"
                    )}
                  />
                  {device.status === "online" ? "Online" : "Offline"}
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
              <span className="text-xs text-muted-foreground">Last seen: {device.lastSeen}</span>
              <div className="flex items-center gap-1">
                <button className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground">
                  <Settings className="h-4 w-4" />
                </button>
                <button className="rounded-md p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

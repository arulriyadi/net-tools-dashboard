"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  Play,
  Square,
  RotateCcw,
  RefreshCw,
  Terminal,
  CheckCircle,
  Clock,
  AlertCircle,
  Cpu,
  Users,
  FileText,
} from "lucide-react"

interface ServiceAction {
  label: string
  icon: React.ComponentType<{ className?: string }>
  variant: "default" | "destructive" | "warning"
  command: string
}

const actions: ServiceAction[] = [
  { label: "Start", icon: Play, variant: "default", command: "systemctl start nginx" },
  { label: "Stop", icon: Square, variant: "destructive", command: "systemctl stop nginx" },
  { label: "Restart", icon: RotateCcw, variant: "warning", command: "systemctl restart nginx" },
  { label: "Reload", icon: RefreshCw, variant: "default", command: "systemctl reload nginx" },
]

const serviceInfo = {
  status: "running" as const,
  pid: 1234,
  uptime: "15 days, 4 hours, 32 minutes",
  version: "nginx/1.24.0",
  configPath: "/etc/nginx/nginx.conf",
  workers: 4,
  connections: 1247,
  requests: 45892,
}

const recentCommands = [
  { time: "14:32:15", command: "systemctl reload nginx", status: "success" },
  { time: "14:30:42", command: "nginx -t", status: "success" },
  { time: "10:15:33", command: "systemctl restart nginx", status: "success" },
  { time: "09:45:18", command: "nginx -t", status: "error" },
]

export function NginxServiceManagement() {
  const [isExecuting, setIsExecuting] = useState(false)

  const handleAction = (action: ServiceAction) => {
    setIsExecuting(true)
    setTimeout(() => setIsExecuting(false), 1500)
  }

  return (
    <div className="space-y-6">
      {/* Service Status Card */}
      <div className="rounded-lg border border-border bg-card p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div
              className={cn(
                "flex h-16 w-16 items-center justify-center rounded-full",
                serviceInfo.status === "running" ? "bg-success/10" : "bg-destructive/10"
              )}
            >
              {serviceInfo.status === "running" ? (
                <CheckCircle className="h-8 w-8 text-success" />
              ) : (
                <AlertCircle className="h-8 w-8 text-destructive" />
              )}
            </div>
            <div>
              <h2 className="text-xl font-semibold text-card-foreground">Nginx Service</h2>
              <p className="text-sm text-muted-foreground">{serviceInfo.version}</p>
              <div className="mt-1 flex items-center gap-2">
                <span
                  className={cn(
                    "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
                    serviceInfo.status === "running"
                      ? "bg-success/10 text-success"
                      : "bg-destructive/10 text-destructive"
                  )}
                >
                  {serviceInfo.status === "running" ? "Running" : "Stopped"}
                </span>
                <span className="text-xs text-muted-foreground">PID: {serviceInfo.pid}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {actions.map((action) => (
              <button
                key={action.label}
                onClick={() => handleAction(action)}
                disabled={isExecuting}
                className={cn(
                  "inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors disabled:opacity-50",
                  action.variant === "destructive"
                    ? "bg-destructive/10 text-destructive hover:bg-destructive/20"
                    : action.variant === "warning"
                    ? "bg-warning/10 text-warning hover:bg-warning/20"
                    : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                )}
              >
                <action.icon className="h-4 w-4" />
                {action.label}
              </button>
            ))}
          </div>
        </div>

        {/* Service Stats */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-md bg-muted/50 p-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span className="text-sm">Uptime</span>
            </div>
            <p className="mt-1 text-lg font-medium text-card-foreground">{serviceInfo.uptime}</p>
          </div>
          <div className="rounded-md bg-muted/50 p-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Cpu className="h-4 w-4" />
              <span className="text-sm">Worker Processes</span>
            </div>
            <p className="mt-1 text-lg font-medium text-card-foreground">{serviceInfo.workers}</p>
          </div>
          <div className="rounded-md bg-muted/50 p-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="h-4 w-4" />
              <span className="text-sm">Active Connections</span>
            </div>
            <p className="mt-1 text-lg font-medium text-card-foreground">
              {serviceInfo.connections.toLocaleString()}
            </p>
          </div>
          <div className="rounded-md bg-muted/50 p-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <FileText className="h-4 w-4" />
              <span className="text-sm">Total Requests</span>
            </div>
            <p className="mt-1 text-lg font-medium text-card-foreground">
              {serviceInfo.requests.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Quick Actions & Command History */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Quick Actions */}
        <div className="rounded-lg border border-border bg-card">
          <div className="border-b border-border p-4">
            <h3 className="font-medium text-card-foreground">Quick Actions</h3>
          </div>
          <div className="p-4 space-y-3">
            <button className="flex w-full items-center gap-3 rounded-md border border-border p-3 text-left hover:bg-muted/50">
              <div className="rounded-md bg-primary/10 p-2">
                <Terminal className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="font-medium text-card-foreground">Test Configuration</p>
                <p className="text-xs text-muted-foreground">nginx -t</p>
              </div>
            </button>
            <button className="flex w-full items-center gap-3 rounded-md border border-border p-3 text-left hover:bg-muted/50">
              <div className="rounded-md bg-primary/10 p-2">
                <FileText className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="font-medium text-card-foreground">View Error Log</p>
                <p className="text-xs text-muted-foreground">/var/log/nginx/error.log</p>
              </div>
            </button>
            <button className="flex w-full items-center gap-3 rounded-md border border-border p-3 text-left hover:bg-muted/50">
              <div className="rounded-md bg-primary/10 p-2">
                <FileText className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="font-medium text-card-foreground">View Access Log</p>
                <p className="text-xs text-muted-foreground">/var/log/nginx/access.log</p>
              </div>
            </button>
          </div>
        </div>

        {/* Command History */}
        <div className="rounded-lg border border-border bg-card">
          <div className="border-b border-border p-4">
            <h3 className="font-medium text-card-foreground">Recent Commands</h3>
          </div>
          <div className="divide-y divide-border">
            {recentCommands.map((cmd, i) => (
              <div key={i} className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "h-2 w-2 rounded-full",
                      cmd.status === "success" ? "bg-success" : "bg-destructive"
                    )}
                  />
                  <code className="text-sm text-muted-foreground">{cmd.command}</code>
                </div>
                <span className="text-xs text-muted-foreground">{cmd.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

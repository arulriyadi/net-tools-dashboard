"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  Globe,
  Plus,
  Edit,
  Trash2,
  MoreVertical,
  ExternalLink,
  Shield,
  Check,
  X,
} from "lucide-react"

interface VirtualHost {
  id: string
  domain: string
  upstream: string
  ssl: boolean
  status: "active" | "inactive"
  lastModified: string
}

const virtualHosts: VirtualHost[] = [
  {
    id: "1",
    domain: "api.example.com",
    upstream: "localhost:3000",
    ssl: true,
    status: "active",
    lastModified: "2024-01-15 10:30",
  },
  {
    id: "2",
    domain: "app.example.com",
    upstream: "localhost:8080",
    ssl: true,
    status: "active",
    lastModified: "2024-01-14 15:45",
  },
  {
    id: "3",
    domain: "staging.example.com",
    upstream: "localhost:3001",
    ssl: false,
    status: "inactive",
    lastModified: "2024-01-10 09:20",
  },
  {
    id: "4",
    domain: "admin.example.com",
    upstream: "localhost:4000",
    ssl: true,
    status: "active",
    lastModified: "2024-01-12 18:00",
  },
]

export function NginxUIManagement() {
  const [selectedHosts, setSelectedHosts] = useState<string[]>([])

  const toggleHost = (id: string) => {
    setSelectedHosts((prev) =>
      prev.includes(id) ? prev.filter((h) => h !== id) : [...prev, id]
    )
  }

  return (
    <div className="space-y-4">
      {/* Actions Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            <Plus className="h-4 w-4" />
            Add Virtual Host
          </button>
          {selectedHosts.length > 0 && (
            <button className="inline-flex items-center gap-2 rounded-md bg-destructive px-4 py-2 text-sm font-medium text-destructive-foreground hover:bg-destructive/90">
              <Trash2 className="h-4 w-4" />
              Delete ({selectedHosts.length})
            </button>
          )}
        </div>
        <div className="text-sm text-muted-foreground">
          {virtualHosts.length} virtual hosts configured
        </div>
      </div>

      {/* Virtual Hosts Table */}
      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="w-12 px-4 py-3">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-input"
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedHosts(virtualHosts.map((h) => h.id))
                    } else {
                      setSelectedHosts([])
                    }
                  }}
                />
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Domain
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Upstream
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                SSL
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Status
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Last Modified
              </th>
              <th className="w-24 px-4 py-3 text-right text-sm font-medium text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {virtualHosts.map((host) => (
              <tr key={host.id} className="hover:bg-muted/30">
                <td className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selectedHosts.includes(host.id)}
                    onChange={() => toggleHost(host.id)}
                    className="h-4 w-4 rounded border-input"
                  />
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium text-card-foreground">{host.domain}</span>
                    <a
                      href={`https://${host.domain}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary"
                    >
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <code className="rounded bg-muted px-2 py-1 text-xs text-muted-foreground">
                    {host.upstream}
                  </code>
                </td>
                <td className="px-4 py-3">
                  {host.ssl ? (
                    <div className="flex items-center gap-1 text-success">
                      <Shield className="h-4 w-4" />
                      <Check className="h-3 w-3" />
                    </div>
                  ) : (
                    <X className="h-4 w-4 text-muted-foreground" />
                  )}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
                      host.status === "active"
                        ? "bg-success/10 text-success"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {host.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-muted-foreground">
                  {host.lastModified}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <button className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground">
                      <Edit className="h-4 w-4" />
                    </button>
                    <button className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground">
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Config Editor Preview */}
      <div className="rounded-lg border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border p-4">
          <h3 className="font-medium text-card-foreground">Configuration Preview</h3>
          <div className="flex items-center gap-2">
            <button className="rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:bg-muted">
              Test Config
            </button>
            <button className="rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground hover:bg-primary/90">
              Apply Changes
            </button>
          </div>
        </div>
        <div className="p-4">
          <pre className="overflow-x-auto rounded-md bg-muted p-4 font-mono text-xs text-muted-foreground">
{`server {
    listen 80;
    listen 443 ssl;
    server_name api.example.com;

    ssl_certificate /etc/letsencrypt/live/api.example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/api.example.com/privkey.pem;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}`}
          </pre>
        </div>
      </div>
    </div>
  )
}

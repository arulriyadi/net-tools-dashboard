import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { NginxServiceManagement } from "@/components/nginx/nginx-service-management"

export default function NginxServicePage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Service Management</h1>
          <p className="text-muted-foreground">Control Nginx service status and operations</p>
        </div>
        <NginxServiceManagement />
      </div>
    </DashboardLayout>
  )
}

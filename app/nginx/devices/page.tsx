import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { DeviceInventory } from "@/components/nginx/device-inventory"

export default function DeviceInventoryPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Device Inventory</h1>
          <p className="text-muted-foreground">Manage and monitor connected devices</p>
        </div>
        <DeviceInventory />
      </div>
    </DashboardLayout>
  )
}

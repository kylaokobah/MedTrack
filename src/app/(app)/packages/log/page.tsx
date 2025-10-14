import PageHeader from "@/components/shared/page-header"
import PackageLogForm from "@/components/packages/package-log-form"
import { orders } from "@/lib/data"

export default function LogPackagePage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Log Received Package" />
      <PackageLogForm orders={orders} />
    </div>
  )
}

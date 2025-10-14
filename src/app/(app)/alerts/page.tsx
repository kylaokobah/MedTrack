import PageHeader from "@/components/shared/page-header"
import AlertsTable from "@/components/alerts/alerts-table"
import { alerts } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Bot } from "lucide-react"

export default function AlertsPage() {
  return (
    <div>
      <PageHeader title="Alerts">
        <Button size="sm" variant="outline" className="h-8 gap-1">
            <Bot className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
            Get Daily Digest
            </span>
        </Button>
      </PageHeader>
      <AlertsTable alerts={alerts} />
    </div>
  )
}

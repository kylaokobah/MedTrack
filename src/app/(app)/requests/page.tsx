
import Link from "next/link"
import { Button } from "@/components/ui/button"
import PageHeader from "@/components/shared/page-header"
import RequestsTable from "@/components/requests/requests-table"
import { supplyRequests } from "@/lib/data"
import { PlusCircle } from "lucide-react"

export default function RequestsPage() {
  return (
    <div>
      <PageHeader title="Office Supply Requests">
        <Button size="sm" className="h-8 gap-1" asChild>
          <Link href="/requests/create">
            <PlusCircle className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              New Request
            </span>
          </Link>
        </Button>
      </PageHeader>
      <RequestsTable requests={supplyRequests} />
    </div>
  )
}

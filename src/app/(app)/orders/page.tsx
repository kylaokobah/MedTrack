import Link from "next/link"
import { PlusCircle, File } from "lucide-react"
import { Button } from "@/components/ui/button"
import PageHeader from "@/components/shared/page-header"
import OrdersTable from "@/components/orders/orders-table"
import { orders } from "@/lib/data"

export default function OrdersPage() {
  return (
    <div>
      <PageHeader title="Orders">
        <div className="flex gap-2">
            <Button size="sm" variant="outline" className="h-8 gap-1">
                <File className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Export
                </span>
            </Button>
            <Button size="sm" asChild className="h-8 gap-1">
              <Link href="/orders/create">
                <PlusCircle className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Create Order
                </span>
              </Link>
            </Button>
        </div>
      </PageHeader>
      <OrdersTable orders={orders} />
    </div>
  )
}

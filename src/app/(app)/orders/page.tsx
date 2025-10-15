'use client';

import Link from "next/link"
import { PlusCircle, File } from "lucide-react"
import { Button } from "@/components/ui/button"
import PageHeader from "@/components/shared/page-header"
import OrdersTable from "@/components/orders/orders-table"
import { orders } from "@/lib/data"
import type { Order, OrderItem } from "@/lib/types";

export default function OrdersPage() {

  const handleExport = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    
    // Headers
    const headers = [
      "Order ID",
      "Order Number",
      "Vendor",
      "Order Date",
      "Status",
      "Item Name",
      "Quantity Ordered",
      "Quantity Received",
    ];
    csvContent += headers.join(",") + "\r\n";

    // Rows
    orders.forEach((order: Order) => {
      order.items.forEach((item: OrderItem) => {
        const row = [
          order.id,
          order.orderNumber,
          order.vendor,
          order.orderDate,
          order.status,
          `"${item.name}"`,
          item.quantityOrdered,
          item.quantityReceived,
        ].join(",");
        csvContent += row + "\r\n";
      });
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "orders.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };


  return (
    <div>
      <PageHeader title="Orders">
        <div className="flex gap-2">
            <Button size="sm" variant="outline" className="h-8 gap-1" onClick={handleExport}>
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

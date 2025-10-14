"use client"

import { useState } from "react"
import type { Order } from "@/lib/types"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Separator } from "@/components/ui/separator"
import { Check, PackagePlus } from "lucide-react"

export default function PackageLogForm({ orders }: { orders: Order[] }) {
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null)

  const selectedOrder = orders.find((o) => o.id === selectedOrderId)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Package Details</CardTitle>
        <CardDescription>
          Select an order to reconcile received items.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="grid gap-2">
            <Label htmlFor="order-id">Link to Order</Label>
            <Select onValueChange={setSelectedOrderId}>
              <SelectTrigger id="order-id" aria-label="Select order">
                <SelectValue placeholder="Select a purchase order..." />
              </SelectTrigger>
              <SelectContent>
                {orders.map((order) => (
                  <SelectItem key={order.id} value={order.id}>
                    {order.orderNumber} - {order.vendor}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="tracking-number">Tracking Number</Label>
            <Input id="tracking-number" placeholder="Enter tracking number" />
          </div>
        </div>

        {selectedOrder && (
          <>
            <Separator />
            <div>
              <h3 className="text-lg font-medium font-headline">Items Checklist</h3>
              <p className="text-sm text-muted-foreground">
                Enter the quantity received for each item in this shipment.
              </p>
            </div>
            <div className="border rounded-md">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item Name</TableHead>
                    <TableHead className="w-[120px]">Ordered</TableHead>
                    <TableHead className="w-[120px]">Received</TableHead>
                    <TableHead className="w-[150px]">Enter Quantity</TableHead>
                    <TableHead className="w-[100px] text-center">Remaining</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {selectedOrder.items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>{item.quantityOrdered}</TableCell>
                      <TableCell>{item.quantityReceived}</TableCell>
                      <TableCell>
                        <Input type="number" placeholder="0" className="h-8" />
                      </TableCell>
                      <TableCell className="text-center">
                        {item.quantityOrdered - item.quantityReceived}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </>
        )}
      </CardContent>
      <CardFooter className="border-t px-6 py-4">
        <Button disabled={!selectedOrder}>
          <PackagePlus className="mr-2 h-4 w-4" /> Log Package
        </Button>
      </CardFooter>
    </Card>
  )
}

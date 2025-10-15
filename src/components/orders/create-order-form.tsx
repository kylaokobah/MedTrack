"use client"

import { useState } from "react"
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
import { PlusCircle, Trash2, Save } from "lucide-react"

const vendors = ["Medline", "McKesson", "Staples"]

export default function CreateOrderForm() {
  const [items, setItems] = useState([{ id: 1, name: "", quantity: 1 }])

  const handleAddItem = () => {
    setItems([...items, { id: Date.now(), name: "", quantity: 1 }])
  }

  const handleRemoveItem = (id: number) => {
    setItems(items.filter((item) => item.id !== id))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Order Details</CardTitle>
        <CardDescription>
          Fill out the form to create a new purchase order.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="grid gap-2">
            <Label htmlFor="vendor">Vendor</Label>
            <Select>
              <SelectTrigger id="vendor" aria-label="Select vendor">
                <SelectValue placeholder="Select a vendor..." />
              </SelectTrigger>
              <SelectContent>
                {vendors.map((vendor) => (
                  <SelectItem key={vendor} value={vendor}>
                    {vendor}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="order-number">Purchase Order #</Label>
            <Input id="order-number" placeholder="Enter PO number" />
          </div>
        </div>

        <div>
            <h3 className="text-lg font-medium font-headline">Items</h3>
            <p className="text-sm text-muted-foreground">
                Add the items for this order.
            </p>
        </div>
        <div className="border rounded-md">
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Item Name</TableHead>
                <TableHead className="w-[120px]">Quantity</TableHead>
                <TableHead className="w-[50px]"></TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {items.map((item) => (
                <TableRow key={item.id}>
                    <TableCell>
                    <Input placeholder="Enter item name" />
                    </TableCell>
                    <TableCell>
                    <Input type="number" placeholder="1" min={1} />
                    </TableCell>
                    <TableCell>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemoveItem(item.id)}
                        disabled={items.length === 1}
                    >
                        <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                    </TableCell>
                </TableRow>
                ))}
            </TableBody>
            </Table>
        </div>
         <Button variant="outline" size="sm" onClick={handleAddItem} className="w-fit">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Item
        </Button>
      </CardContent>
      <CardFooter className="border-t px-6 py-4">
        <Button>
          <Save className="mr-2 h-4 w-4" /> Save Order
        </Button>
      </CardFooter>
    </Card>
  )
}

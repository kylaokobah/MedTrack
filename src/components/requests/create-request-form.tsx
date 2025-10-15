
"use client"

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
import { Save } from "lucide-react"

export default function CreateRequestForm() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Request Details</CardTitle>
        <CardDescription>
          Fill out the form to create a new supply request.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="grid gap-2">
            <Label htmlFor="item-name">Item Name</Label>
            <Input id="item-name" placeholder="Enter the item you are requesting" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="quantity">Quantity</Label>
            <Input id="quantity" type="number" placeholder="Enter quantity" min={1} defaultValue={1} />
          </div>
        </div>
      </CardContent>
      <CardFooter className="border-t px-6 py-4">
        <Button>
          <Save className="mr-2 h-4 w-4" /> Submit Request
        </Button>
      </CardFooter>
    </Card>
  )
}

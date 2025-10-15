'use client';

import PageHeader from "@/components/shared/page-header";
import { orders } from "@/lib/data";
import { notFound } from "next/navigation";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button";
import { Pencil, Printer } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const statusVariantMap: { [key: string]: "default" | "secondary" | "destructive" | "outline" } = {
    "Pending": "secondary",
    "Partially Received": "outline",
    "Completed": "default",
    "Delayed": "destructive"
}

export default function OrderDetailsPage({ params }: { params: { id: string } }) {
    const order = orders.find(o => o.id === params.id);

    if (!order) {
        notFound();
    }

    const handlePrint = () => {
        window.print();
    }

    return (
        <div className="flex flex-col gap-8">
            <PageHeader title={`Order ${order.orderNumber}`}>
                <div className="flex items-center gap-2">
                    <Button variant="outline" onClick={handlePrint}>
                        <Printer className="mr-2 h-4 w-4" />
                        Print
                    </Button>
                    <Button>
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit Order
                    </Button>
                </div>
            </PageHeader>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Order Summary</CardTitle>
                    <CardDescription>Details for purchase order {order.orderNumber}.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6">
                    <div className="grid md:grid-cols-3 gap-4">
                        <div className="grid gap-1.5">
                            <h3 className="text-sm font-medium text-muted-foreground">Vendor</h3>
                            <p>{order.vendor}</p>
                        </div>
                        <div className="grid gap-1.5">
                            <h3 className="text-sm font-medium text-muted-foreground">Order Date</h3>
                            <p>{new Date(order.orderDate).toLocaleDateString()}</p>
                        </div>
                        <div className="grid gap-1.5">
                            <h3 className="text-sm font-medium text-muted-foreground">Status</h3>
                            <p>
                                <Badge variant={statusVariantMap[order.status] || "secondary"}>
                                    {order.status}
                                </Badge>
                            </p>
                        </div>
                    </div>
                    <Separator />
                     <div>
                        <h3 className="text-lg font-medium font-headline">Items</h3>
                        <p className="text-sm text-muted-foreground">
                            A detailed list of items in this order.
                        </p>
                    </div>
                    <div className="border rounded-md">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Item Name</TableHead>
                                    <TableHead className="text-center">Ordered</TableHead>
                                    <TableHead className="text-center">Received</TableHead>
                                    <TableHead className="text-center">Remaining</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {order.items.map(item => (
                                    <TableRow key={item.id}>
                                        <TableCell className="font-medium">{item.name}</TableCell>
                                        <TableCell className="text-center">{item.quantityOrdered}</TableCell>
                                        <TableCell className="text-center">{item.quantityReceived}</TableCell>
                                        <TableCell className="text-center">{item.quantityOrdered - item.quantityReceived}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
                 <CardFooter className="text-xs text-muted-foreground">
                    Total items: {order.items.reduce((acc, item) => acc + item.quantityOrdered, 0)}
                </CardFooter>
            </Card>
        </div>
    )
}

import type { Alert } from "@/lib/types"
import Link from "next/link"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MoreHorizontal, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const statusVariantMap: { [key: string]: "default" | "secondary" | "destructive" | "outline" } = {
    "Open": "destructive",
    "Resolved": "secondary",
}


export default function AlertsTable({ alerts }: { alerts: Alert[] }) {
  return (
    <Card>
        <CardHeader>
            <CardTitle className="font-headline text-2xl">Active & Resolved Alerts</CardTitle>
            <CardDescription>Automated alerts for missing items and delayed orders.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Alert Message</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="hidden md:table-cell">Order ID</TableHead>
                    <TableHead className="hidden md:table-cell">Date</TableHead>
                    <TableHead>
                        <span className="sr-only">Actions</span>
                    </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {alerts.map((alert) => (
                    <TableRow key={alert.id} className={alert.status === 'Open' ? 'bg-destructive/10' : ''}>
                        <TableCell className="font-medium">
                            <div className="flex items-center gap-2">
                                <Bell className="h-4 w-4 text-destructive" />
                                {alert.message}
                            </div>
                        </TableCell>
                        <TableCell>
                            <Badge variant={statusVariantMap[alert.status] || "secondary"} className="capitalize">{alert.status}</Badge>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">{alert.orderId}</TableCell>
                        <TableCell className="hidden md:table-cell">
                        {new Date(alert.createdAt).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                            <Button aria-haspopup="true" size="icon" variant="ghost">
                                <MoreHorizontal className="h-4 w-4" />
                                <span className="sr-only">Toggle menu</span>
                            </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem asChild>
                                <Link href={`/orders/${alert.orderId}`}>View Order</Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem>Mark as Resolved</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
    </Card>
  )
}

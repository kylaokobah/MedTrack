import type { SupplyRequest } from "@/lib/types"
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
import { MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const statusVariantMap: { [key: string]: "default" | "secondary" | "destructive" | "outline" } = {
    "New": "outline",
    "Approved": "default",
    "Ordered": "secondary",
    "Declined": "destructive"
}


export default function RequestsTable({ requests }: { requests: SupplyRequest[] }) {
  return (
    <Card>
        <CardHeader>
            <CardTitle className="font-headline text-2xl">Manage Requests</CardTitle>
            <CardDescription>Review and update office supply requests.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="hidden md:table-cell">Quantity</TableHead>
                    <TableHead className="hidden md:table-cell">Requester</TableHead>
                    <TableHead className="hidden md:table-cell">Date</TableHead>
                    <TableHead>
                        <span className="sr-only">Actions</span>
                    </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {requests.map((request) => (
                    <TableRow key={request.id}>
                        <TableCell className="font-medium">{request.itemName}</TableCell>
                        <TableCell>
                            <Badge variant={statusVariantMap[request.status] || "secondary"} className="capitalize">{request.status}</Badge>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">{request.quantity}</TableCell>
                        <TableCell className="hidden md:table-cell">{request.requester}</TableCell>
                        <TableCell className="hidden md:table-cell">
                        {new Date(request.requestDate).toLocaleDateString()}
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
                            <DropdownMenuItem>Approve</DropdownMenuItem>
                            <DropdownMenuItem>Decline</DropdownMenuItem>
                            <DropdownMenuItem>Mark as Ordered</DropdownMenuItem>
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

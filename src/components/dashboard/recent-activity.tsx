import { recentActivity } from "@/lib/data"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Package, ClipboardList, PackageSearch } from "lucide-react"

const activityIcons = {
    Order: <PackageSearch className="h-4 w-4" />,
    Package: <Package className="h-4 w-4" />,
    Request: <ClipboardList className="h-4 w-4" />,
}

export default function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Recent Activity</CardTitle>
        <CardDescription>
          A log of the latest activities in the system.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-8">
        {recentActivity.map((activity) => (
            <div key={activity.id} className="flex items-center gap-4">
                <Avatar className="hidden h-9 w-9 sm:flex">
                    <AvatarFallback>{activityIcons[activity.type]}</AvatarFallback>
                </Avatar>
                <div className="grid gap-1">
                    <p className="text-sm font-medium leading-none">
                    {activity.description}
                    </p>
                    <p className="text-sm text-muted-foreground">
                    by {activity.user} &middot; {new Date(activity.timestamp).toLocaleDateString()}
                    </p>
                </div>
            </div>
        ))}
      </CardContent>
    </Card>
  )
}

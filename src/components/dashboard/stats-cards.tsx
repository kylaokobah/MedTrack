import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Archive, PackageSearch, Bell, ClipboardList } from "lucide-react"

export default function StatsCards() {
  const stats = [
    { title: "Packages Received (Month)", value: "128", icon: Archive },
    { title: "Open Orders", value: "32", icon: PackageSearch },
    { title: "Active Alerts", value: "4", icon: Bell },
    { title: "Pending Requests", value: "7", icon: ClipboardList },
  ]
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {stat.title}
            </CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">
              +2.1% from last month
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

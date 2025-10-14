"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart"

const chartData = [
  { month: "January", packages: 186 },
  { month: "February", packages: 305 },
  { month: "March", packages: 237 },
  { month: "April", packages: 173 },
  { month: "May", packages: 209 },
  { month: "June", packages: 214 },
  { month: "July", packages: 128 },
]

const chartConfig = {
  packages: {
    label: "Packages",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

export default function PackagesChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Packages Received</CardTitle>
        <CardDescription>January - July 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <YAxis />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="packages" fill="var(--color-packages)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

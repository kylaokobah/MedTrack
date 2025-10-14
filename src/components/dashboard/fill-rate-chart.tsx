"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis } from "recharts"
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
    { month: "January", fillRate: 88 },
    { month: "February", fillRate: 92 },
    { month: "March", fillRate: 95 },
    { month: "April", fillRate: 85 },
    { month: "May", fillRate: 90 },
    { month: "June", fillRate: 93 },
    { month: "July", fillRate: 91 },
]

const chartConfig = {
  fillRate: {
    label: "Fill Rate",
    color: "hsl(var(--accent))",
  },
} satisfies ChartConfig

export default function FillRateChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Order Fill Rate</CardTitle>
        <CardDescription>Percentage of items received vs. ordered</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <YAxis
              tickFormatter={(value) => `${value}%`}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Line
              dataKey="fillRate"
              type="monotone"
              stroke="var(--color-fillRate)"
              strokeWidth={2}
              dot={true}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { ArrowDown, ArrowUp } from "lucide-react"
import { useState } from "react"

const portfolioData = {
  daily: [
    { time: "9:00", value: 124500 },
    { time: "10:00", value: 125200 },
    { time: "11:00", value: 124800 },
    { time: "12:00", value: 126100 },
    { time: "13:00", value: 125900 },
    { time: "14:00", value: 127300 },
    { time: "15:00", value: 128450 },
    { time: "16:00", value: 128234 },
  ],
  weekly: [
    { time: "Mon", value: 122000 },
    { time: "Tue", value: 124500 },
    { time: "Wed", value: 123800 },
    { time: "Thu", value: 126200 },
    { time: "Fri", value: 128234 },
  ],
  monthly: [
    { time: "Week 1", value: 118000 },
    { time: "Week 2", value: 121500 },
    { time: "Week 3", value: 124200 },
    { time: "Week 4", value: 128234 },
  ],
}

export function PortfolioOverview() {
  const [timeframe, setTimeframe] = useState<"daily" | "weekly" | "monthly">("daily")

  const currentValue = 128234.56
  const dailyChange = 3734.56
  const dailyChangePercent = 3.0
  const weeklyChange = 5734.56
  const weeklyChangePercent = 4.68
  const monthlyChange = 10234.56
  const monthlyChangePercent = 8.67

  const getChange = () => {
    switch (timeframe) {
      case "daily":
        return { amount: dailyChange, percent: dailyChangePercent }
      case "weekly":
        return { amount: weeklyChange, percent: weeklyChangePercent }
      case "monthly":
        return { amount: monthlyChange, percent: monthlyChangePercent }
    }
  }

  const change = getChange()
  const isPositive = change.amount > 0

  return (
    <Card className="border-border/50">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardDescription className="text-muted-foreground">Total Portfolio Value</CardDescription>
            <CardTitle className="text-4xl font-bold tracking-tight">
              ${currentValue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </CardTitle>
            <div className="flex items-center gap-2 text-sm">
              <div
                className={`flex items-center gap-1 font-medium ${isPositive ? "text-success" : "text-destructive"}`}
              >
                {isPositive ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}$
                {Math.abs(change.amount).toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
                <span>
                  ({isPositive ? "+" : "-"}
                  {Math.abs(change.percent).toFixed(2)}%)
                </span>
              </div>
              <span className="text-muted-foreground capitalize">{timeframe}</span>
            </div>
          </div>
          <Tabs value={timeframe} onValueChange={(v) => setTimeframe(v as any)} className="w-auto">
            <TabsList className="grid grid-cols-3">
              <TabsTrigger value="daily" className="text-xs">
                1D
              </TabsTrigger>
              <TabsTrigger value="weekly" className="text-xs">
                1W
              </TabsTrigger>
              <TabsTrigger value="monthly" className="text-xs">
                1M
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={portfolioData[timeframe]}>
            <XAxis
              dataKey="time"
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="rounded-lg border border-border bg-card p-2 shadow-sm">
                      <div className="text-xs text-muted-foreground">{payload[0].payload.time}</div>
                      <div className="font-semibold text-card-foreground">
                        ${payload[0].value?.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                      </div>
                    </div>
                  )
                }
                return null
              }}
            />
            <Line type="monotone" dataKey="value" stroke="hsl(var(--success))" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

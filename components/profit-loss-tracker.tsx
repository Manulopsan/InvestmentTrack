"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Cell } from "recharts"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { TrendingDown, TrendingUp } from "lucide-react"
import { useState } from "react"

const plData = {
  all: [
    { asset: "AAPL", value: 4523.45, type: "gain" },
    { asset: "MSFT", value: 3234.12, type: "gain" },
    { asset: "GOOGL", value: -1234.56, type: "loss" },
    { asset: "TSLA", value: -892.34, type: "loss" },
    { asset: "VTI", value: 5678.9, type: "gain" },
    { asset: "SCHD", value: 2345.67, type: "gain" },
  ],
  stocks: [
    { asset: "AAPL", value: 4523.45, type: "gain" },
    { asset: "MSFT", value: 3234.12, type: "gain" },
    { asset: "GOOGL", value: -1234.56, type: "loss" },
    { asset: "TSLA", value: -892.34, type: "loss" },
  ],
  etfs: [
    { asset: "VTI", value: 5678.9, type: "gain" },
    { asset: "SCHD", value: 2345.67, type: "gain" },
  ],
}

export function ProfitLossTracker() {
  const [assetFilter, setAssetFilter] = useState<"all" | "stocks" | "etfs">("all")
  const [timeRange, setTimeRange] = useState("ytd")

  const data = plData[assetFilter]
  const totalGains = data.filter((d) => d.type === "gain").reduce((sum, d) => sum + d.value, 0)
  const totalLosses = Math.abs(data.filter((d) => d.type === "loss").reduce((sum, d) => sum + d.value, 0))
  const netPL = totalGains - totalLosses

  return (
    <Card className="border-border/50">
      <CardHeader>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>Profit & Loss Tracker</CardTitle>
            <CardDescription>Performance breakdown by asset</CardDescription>
          </div>
          <div className="flex gap-2">
            <Select value={assetFilter} onValueChange={(v: any) => setAssetFilter(v)}>
              <SelectTrigger className="w-[130px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Assets</SelectItem>
                <SelectItem value="stocks">Stocks</SelectItem>
                <SelectItem value="etfs">ETFs</SelectItem>
              </SelectContent>
            </Select>
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-[130px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1m">1 Month</SelectItem>
                <SelectItem value="3m">3 Months</SelectItem>
                <SelectItem value="ytd">Year to Date</SelectItem>
                <SelectItem value="1y">1 Year</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Summary Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-success/30 bg-success/5">
            <CardHeader className="pb-2">
              <CardDescription className="text-success">Total Gains</CardDescription>
              <CardTitle className="text-2xl text-success">
                ${totalGains.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card className="border-destructive/30 bg-destructive/5">
            <CardHeader className="pb-2">
              <CardDescription className="text-destructive">Total Losses</CardDescription>
              <CardTitle className="text-2xl text-destructive">
                ${totalLosses.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card
            className={`border-${netPL >= 0 ? "success" : "destructive"}/30 bg-${netPL >= 0 ? "success" : "destructive"}/5`}
          >
            <CardHeader className="pb-2">
              <CardDescription className={netPL >= 0 ? "text-success" : "text-destructive"}>Net P/L</CardDescription>
              <CardTitle className={`text-2xl ${netPL >= 0 ? "text-success" : "text-destructive"}`}>
                {netPL >= 0 ? "+" : ""}${netPL.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </CardTitle>
            </CardHeader>
          </Card>
        </div>

        {/* Bar Chart */}
        <div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <XAxis
                dataKey="asset"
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
                tickFormatter={(value) => `$${(value / 1000).toFixed(1)}k`}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload
                    return (
                      <div className="rounded-lg border border-border bg-card p-3 shadow-sm">
                        <div className="font-semibold text-card-foreground mb-1">{data.asset}</div>
                        <div className={`font-semibold ${data.type === "gain" ? "text-success" : "text-destructive"}`}>
                          {data.type === "gain" ? "+" : ""}$
                          {data.value.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                        </div>
                      </div>
                    )
                  }
                  return null
                }}
              />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.type === "gain" ? "hsl(var(--success))" : "hsl(var(--destructive))"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Detailed List */}
        <div className="space-y-2">
          {data.map((item, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="font-mono">
                  {item.asset}
                </Badge>
                {item.type === "gain" ? (
                  <TrendingUp className="h-4 w-4 text-success" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-destructive" />
                )}
              </div>
              <div className={`font-semibold ${item.type === "gain" ? "text-success" : "text-destructive"}`}>
                {item.type === "gain" ? "+" : ""}${item.value.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

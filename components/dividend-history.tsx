"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { ArrowUpDown, DollarSign } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"

type DividendRecord = {
  date: string
  ticker: string
  amount: number
  shares: number
}

const dividendHistory: DividendRecord[] = [
  { date: "2024-03-15", ticker: "AAPL", amount: 234.5, shares: 100 },
  { date: "2024-03-10", ticker: "MSFT", amount: 189.25, shares: 75 },
  { date: "2024-02-28", ticker: "VTI", amount: 456.8, shares: 200 },
  { date: "2024-02-22", ticker: "SCHD", amount: 312.4, shares: 150 },
  { date: "2024-02-15", ticker: "AAPL", amount: 234.5, shares: 100 },
  { date: "2024-01-30", ticker: "VOO", amount: 523.75, shares: 180 },
  { date: "2024-01-18", ticker: "MSFT", amount: 189.25, shares: 75 },
]

type SortField = "date" | "ticker" | "amount"
type SortDirection = "asc" | "desc"

export function DividendHistory() {
  const [sortField, setSortField] = useState<SortField>("date")
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc")

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("desc")
    }
  }

  const sortedHistory = [...dividendHistory].sort((a, b) => {
    let comparison = 0

    if (sortField === "date") {
      comparison = new Date(a.date).getTime() - new Date(b.date).getTime()
    } else if (sortField === "ticker") {
      comparison = a.ticker.localeCompare(b.ticker)
    } else if (sortField === "amount") {
      comparison = a.amount - b.amount
    }

    return sortDirection === "asc" ? comparison : -comparison
  })

  const totalDividends = dividendHistory.reduce((sum, div) => sum + div.amount, 0)

  return (
    <Card className="border-border/50">
      <CardHeader>
        <div className="flex items-center gap-2">
          <DollarSign className="h-5 w-5 text-primary" />
          <CardTitle>Dividend History</CardTitle>
        </div>
        <CardDescription>
          Total received: <span className="font-semibold text-success">${totalDividends.toFixed(2)}</span>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border border-border">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="-ml-3 h-8 data-[state=open]:bg-accent"
                    onClick={() => handleSort("date")}
                  >
                    Date
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="-ml-3 h-8 data-[state=open]:bg-accent"
                    onClick={() => handleSort("ticker")}
                  >
                    Ticker
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
                <TableHead className="text-right">Shares</TableHead>
                <TableHead className="text-right">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="-mr-3 h-8 data-[state=open]:bg-accent ml-auto"
                    onClick={() => handleSort("amount")}
                  >
                    Amount
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                  </Button>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedHistory.map((record, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">
                    {new Date(record.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="font-mono">
                      {record.ticker}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground">{record.shares}</TableCell>
                  <TableCell className="text-right font-semibold text-success">${record.amount.toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}

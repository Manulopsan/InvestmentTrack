"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Plus, Search, Star, TrendingDown, TrendingUp, X } from "lucide-react"
import { useState } from "react"

type WatchlistItem = {
  ticker: string
  name: string
  price: number
  change: number
  changePercent: number
}

const initialWatchlist: WatchlistItem[] = [
  { ticker: "AAPL", name: "Apple Inc.", price: 178.45, change: 2.34, changePercent: 1.33 },
  { ticker: "MSFT", name: "Microsoft Corp.", price: 412.89, change: -3.21, changePercent: -0.77 },
  { ticker: "GOOGL", name: "Alphabet Inc.", price: 142.56, change: 1.87, changePercent: 1.33 },
  { ticker: "VTI", name: "Vanguard Total Stock Market ETF", price: 245.32, change: 0.98, changePercent: 0.4 },
  { ticker: "SCHD", name: "Schwab US Dividend Equity ETF", price: 78.91, change: 0.45, changePercent: 0.57 },
]

const suggestedStocks: WatchlistItem[] = [
  { ticker: "NVDA", name: "NVIDIA Corp.", price: 875.23, change: 12.45, changePercent: 1.44 },
  { ticker: "TSLA", name: "Tesla Inc.", price: 234.56, change: -5.67, changePercent: -2.36 },
  { ticker: "VOO", name: "Vanguard S&P 500 ETF", price: 456.78, change: 2.34, changePercent: 0.51 },
]

export function Watchlist() {
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>(initialWatchlist)
  const [searchQuery, setSearchQuery] = useState("")

  const addToWatchlist = (item: WatchlistItem) => {
    if (!watchlist.find((w) => w.ticker === item.ticker)) {
      setWatchlist([...watchlist, item])
    }
  }

  const removeFromWatchlist = (ticker: string) => {
    setWatchlist(watchlist.filter((w) => w.ticker !== ticker))
  }

  const filteredWatchlist = watchlist.filter(
    (item) =>
      item.ticker.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Main Watchlist */}
      <Card className="border-border/50 lg:col-span-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>My Watchlist</CardTitle>
              <CardDescription>{watchlist.length} assets tracked</CardDescription>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search watchlist..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {filteredWatchlist.map((item) => (
              <div
                key={item.ticker}
                className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Star className="h-4 w-4 fill-primary text-primary" />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold font-mono">{item.ticker}</span>
                      <Badge variant="outline" className="text-xs">
                        {item.name}
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground mt-0.5">${item.price.toFixed(2)}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div
                      className={`flex items-center gap-1 font-semibold ${item.change >= 0 ? "text-success" : "text-destructive"}`}
                    >
                      {item.change >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                      {item.change >= 0 ? "+" : ""}${item.change.toFixed(2)}
                    </div>
                    <div className={`text-sm ${item.change >= 0 ? "text-success" : "text-destructive"}`}>
                      {item.change >= 0 ? "+" : ""}
                      {item.changePercent.toFixed(2)}%
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFromWatchlist(item.ticker)}
                    className="h-8 w-8"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Suggested Stocks */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>Suggested</CardTitle>
          <CardDescription>Popular stocks & ETFs</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {suggestedStocks.map((item) => (
              <div
                key={item.ticker}
                className="p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="font-semibold font-mono">{item.ticker}</div>
                    <div className="text-xs text-muted-foreground">{item.name}</div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => addToWatchlist(item)}
                    disabled={watchlist.some((w) => w.ticker === item.ticker)}
                    className="h-7"
                  >
                    <Plus className="h-3 w-3 mr-1" />
                    Add
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">${item.price.toFixed(2)}</span>
                  <span className={`text-xs font-medium ${item.change >= 0 ? "text-success" : "text-destructive"}`}>
                    {item.change >= 0 ? "+" : ""}
                    {item.changePercent.toFixed(2)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

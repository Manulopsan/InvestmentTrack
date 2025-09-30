"use client"

import { PortfolioOverview } from "@/components/portfolio-overview"
import { DividendCalendar } from "@/components/dividend-calendar"
import { DividendHistory } from "@/components/dividend-history"
import { ProfitLossTracker } from "@/components/profit-loss-tracker"
import { Watchlist } from "@/components/watchlist"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TrendingUp } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="dark min-h-screen bg-background">
      <div className="container mx-auto p-4 md:p-6 lg:p-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <TrendingUp className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-balance">Investment Dashboard</h1>
              <p className="text-sm text-muted-foreground">Track your portfolio performance and dividends</p>
            </div>
          </div>
        </div>

        {/* Portfolio Overview */}
        <PortfolioOverview />

        {/* Main Content Tabs */}
        <Tabs defaultValue="dividends" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
            <TabsTrigger value="dividends">Dividends</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="watchlist">Watchlist</TabsTrigger>
          </TabsList>

          <TabsContent value="dividends" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <DividendCalendar />
              <DividendHistory />
            </div>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <ProfitLossTracker />
          </TabsContent>

          <TabsContent value="watchlist" className="space-y-6">
            <Watchlist />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "lucide-react"
import { useState } from "react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

const dividendDates = [
  { date: 15, company: "AAPL", amount: 234.5 },
  { date: 18, company: "MSFT", amount: 189.25 },
  { date: 22, company: "VTI", amount: 456.8 },
  { date: 28, company: "SCHD", amount: 312.4 },
]

export function DividendCalendar() {
  const [currentMonth] = useState(new Date())

  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate()

  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay()

  const monthName = currentMonth.toLocaleString("default", { month: "long", year: "numeric" })

  const getDividendForDay = (day: number) => {
    return dividendDates.find((d) => d.date === day)
  }

  return (
    <Card className="border-border/50">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-primary" />
          <CardTitle>Dividend Calendar</CardTitle>
        </div>
        <CardDescription>{monthName}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-7 gap-2">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day} className="text-center text-xs font-medium text-muted-foreground p-2">
              {day}
            </div>
          ))}

          {Array.from({ length: firstDayOfMonth }).map((_, i) => (
            <div key={`empty-${i}`} className="p-2" />
          ))}

          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1
            const dividend = getDividendForDay(day)
            const isToday = day === new Date().getDate() && currentMonth.getMonth() === new Date().getMonth()

            return (
              <TooltipProvider key={day}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div
                      className={`
                        relative aspect-square p-2 text-center text-sm rounded-md
                        ${isToday ? "bg-primary/10 border border-primary/30" : ""}
                        ${dividend ? "bg-success/10 border border-success/30 cursor-pointer hover:bg-success/20" : "hover:bg-muted/50"}
                        transition-colors
                      `}
                    >
                      <span className={dividend ? "font-semibold text-success" : "text-foreground"}>{day}</span>
                      {dividend && (
                        <div className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-success" />
                      )}
                    </div>
                  </TooltipTrigger>
                  {dividend && (
                    <TooltipContent>
                      <div className="space-y-1">
                        <div className="font-semibold">{dividend.company}</div>
                        <div className="text-success">${dividend.amount.toFixed(2)}</div>
                      </div>
                    </TooltipContent>
                  )}
                </Tooltip>
              </TooltipProvider>
            )
          })}
        </div>

        <div className="mt-4 pt-4 border-t border-border">
          <div className="text-sm font-medium mb-2 text-foreground">Upcoming Payments</div>
          <div className="space-y-2">
            {dividendDates.map((div, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="font-mono">
                    {div.company}
                  </Badge>
                  <span className="text-muted-foreground">Day {div.date}</span>
                </div>
                <span className="font-semibold text-success">${div.amount.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

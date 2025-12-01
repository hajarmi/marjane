import { Card, CardContent, CardTitle } from "@/components/ui/card"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface KpiCardProps {
  title: string
  value: number
  previousValue: number
  unit?: string
  icon: LucideIcon
  trend?: "up" | "down"
  sparklineData?: number[]
}

export function KpiCard({ title, value, previousValue, unit = "", icon: Icon, trend, sparklineData }: KpiCardProps) {
  const percentChange = (((value - previousValue) / previousValue) * 100).toFixed(2)
  const isPositive = value >= previousValue

  return (
    <Card className="shadow-md hover:shadow-xl transition-shadow duration-300 border-0 overflow-hidden">
      {/* Blue header section */}
      <div className="bg-gradient-to-r from-blue-800 to-blue-700 text-white p-4">
        <div className="flex items-center justify-between mb-2">
          <CardTitle className="text-sm font-medium text-blue-100">{title}</CardTitle>
          <Icon className="h-5 w-5 text-blue-200" />
        </div>
        <div className="text-4xl font-bold">
          {value.toLocaleString()} {unit}
        </div>
        <div className="text-xs text-blue-200 mt-1">en 2025</div>
      </div>

      {/* White comparison section */}
      <CardContent className="bg-white p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-600">vs 2024</span>
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-slate-800">{previousValue.toLocaleString()}</span>
            <span
              className={cn(
                "text-sm font-semibold px-2 py-1 rounded",
                isPositive ? "text-red-600 bg-red-50" : "text-green-600 bg-green-50",
              )}
            >
              {isPositive ? "+" : ""}
              {percentChange}%
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

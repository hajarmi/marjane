import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type React from "react"

export function ContractDistribution() {
  const contracts = [
    { type: "CDI", count: 5200, color: "#3b82f6" }, // Blue 500
    { type: "CDD", count: 2100, color: "#10b981" }, // Green 500
    { type: "Intérim", count: 783, color: "#f59e0b" }, // Amber 500
    { type: "Stages", count: 383, color: "#8b5cf6" }, // Violet 500
  ]

  const total = contracts.reduce((sum, c) => sum + c.count, 0)

  return (
    <Card className="shadow-md border-slate-200">
      <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 flex flex-row items-center justify-between">
        <CardTitle className="text-slate-800">Type de Contrats</CardTitle>
        <span className="text-sm text-slate-600">2024</span>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="relative w-48 h-48 mx-auto mb-6">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            {
              contracts.reduce(
                (acc, contract, idx) => {
                  const percentage = (contract.count / total) * 100
                  const angle = (percentage / 100) * 360
                  const startAngle = acc.angle
                  const endAngle = startAngle + angle

                  const x1 = 50 + 40 * Math.cos(((startAngle - 90) * Math.PI) / 180)
                  const y1 = 50 + 40 * Math.sin(((startAngle - 90) * Math.PI) / 180)
                  const x2 = 50 + 40 * Math.cos(((endAngle - 90) * Math.PI) / 180)
                  const y2 = 50 + 40 * Math.sin(((endAngle - 90) * Math.PI) / 180)
                  const largeArc = angle > 180 ? 1 : 0

                  const path = `M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`

                  acc.elements.push(<path key={idx} d={path} fill={contract.color} stroke="white" strokeWidth="2" />)

                  acc.angle = endAngle
                  return acc
                },
                { angle: 0, elements: [] as React.JSX.Element[] },
              ).elements
            }
            <circle cx="50" cy="50" r="20" fill="white" />
          </svg>
        </div>

        <div className="space-y-3">
          {contracts.map((contract) => (
            <div key={contract.type} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: contract.color }} />
                <span className="text-sm font-medium text-slate-700">{contract.type}</span>
              </div>
              <span className="text-sm font-semibold text-slate-800">{contract.count.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

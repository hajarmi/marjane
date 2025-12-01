import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function TurnoverChart() {
  const data = [
    { year: "2021", rate: 18.5 },
    { year: "2022", rate: 18.9 },
    { year: "2023", rate: 19.2 },
    { year: "2024", rate: 19.5 },
    { year: "2025", rate: 20.45 },
  ]

  const maxRate = 24
  const minRate = 0

  return (
    <Card className="shadow-lg border-slate-200">
      <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 flex flex-row items-center justify-between">
        <CardTitle className="text-slate-800">Évolution Turnover (5 ans)</CardTitle>
        <span className="text-sm text-slate-600">2021 - 2025</span>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="h-64 relative">
          <svg className="w-full h-full" viewBox="0 0 500 200">
            {/* Grid lines */}
            {[0, 1, 2, 3, 4].map((i) => (
              <line key={i} x1="50" y1={20 + i * 40} x2="480" y2={20 + i * 40} stroke="#e2e8f0" strokeWidth="1" />
            ))}

            <polyline
              points={data
                .map((d, i) => {
                  const x = 50 + (i * 430) / (data.length - 1)
                  const y = 180 - (d.rate / maxRate) * 160
                  return `${x},${y}`
                })
                .join(" ")}
              fill="none"
              stroke="#14b8a6"
              strokeWidth="3"
            />

            {/* Data points */}
            {data.map((d, i) => {
              const x = 50 + (i * 430) / (data.length - 1)
              const y = 180 - (d.rate / maxRate) * 160
              return (
                <g key={i}>
                  <circle cx={x} cy={y} r="5" fill="#14b8a6" />
                  <text x={x} y={y - 15} textAnchor="middle" className="text-xs fill-slate-700 font-semibold">
                    {d.rate}%
                  </text>
                  <text x={x} y="195" textAnchor="middle" className="text-xs fill-slate-600">
                    {d.year}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>
      </CardContent>
    </Card>
  )
}

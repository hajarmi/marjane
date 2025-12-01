import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function AgeDistribution() {
  const ageData = [
    { range: "18-25", count: 950 },
    { range: "26-35", count: 3200 },
    { range: "36-45", count: 2450 },
    { range: "46-55", count: 1200 },
    { range: "56+", count: 283 },
  ]

  const maxCount = Math.max(...ageData.map((d) => d.count))

  return (
    <Card className="shadow-md border-slate-200">
      <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 flex flex-row items-center justify-between">
        <CardTitle className="text-slate-800">Distribution par Âge</CardTitle>
        <span className="text-sm text-slate-600">2024</span>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-4">
          {ageData.map((item) => {
            const percentage = (item.count / maxCount) * 100
            return (
              <div key={item.range}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-700 font-medium">{item.range}</span>
                  <span className="text-slate-600">{item.count.toLocaleString()}</span>
                </div>
                <div className="h-8 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-green-500 to-green-600 transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}

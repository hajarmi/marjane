import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function GenderDistribution() {
  const menPercentage = 60.4
  const womenPercentage = 39.6

  return (
    <Card className="shadow-md border-slate-200">
      <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 flex flex-row items-center justify-between">
        <CardTitle className="text-slate-800">Parité H/F</CardTitle>
        <span className="text-sm text-slate-600">2024</span>
      </CardHeader>
      <CardContent className="pt-6">
        {/* Gender Icons and Labels */}
        <div className="flex justify-around mb-6">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-2">
              <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C10.34 2 9 3.34 9 5s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm0 18c-3.31 0-6-2.69-6-6v-4h12v4c0 3.31-2.69 6-6 6z" />
              </svg>
            </div>
            <p className="text-2xl font-bold text-blue-600">{menPercentage}%</p>
            <p className="text-sm text-slate-600">Hommes</p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-pink-100 mb-2">
              <svg className="w-8 h-8 text-pink-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C10.34 2 9 3.34 9 5s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zm-1.5 18v-6h-3l4.5-6.5L16.5 14h-3v6h-3z" />
              </svg>
            </div>
            <p className="text-2xl font-bold text-pink-600">{womenPercentage}%</p>
            <p className="text-sm text-slate-600">Femmes</p>
          </div>
        </div>

        <div className="relative w-48 h-48 mx-auto">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" fill="none" stroke="#e5e7eb" strokeWidth="20" />

            {/* Men segment - Blue */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="20"
              strokeDasharray={`${menPercentage * 2.513} ${100 * 2.513}`}
              transform="rotate(-90 50 50)"
            />

            {/* Women segment - Pink */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="#ec4899"
              strokeWidth="20"
              strokeDasharray={`${womenPercentage * 2.513} ${100 * 2.513}`}
              strokeDashoffset={`-${menPercentage * 2.513}`}
              transform="rotate(-90 50 50)"
            />

            {/* Center white circle */}
            <circle cx="50" cy="50" r="30" fill="white" />
          </svg>
        </div>
      </CardContent>
    </Card>
  )
}

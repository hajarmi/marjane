import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function RecruitmentMotifChart() {
  const motifs = [
    { name: "Croissance", value2024: 580, value2025: 650 },
    { name: "Remplacement", value2024: 620, value2025: 580 },
    { name: "Saisonnier", value2024: 280, value2025: 290 },
    { name: "Autre", value2024: 146, value2025: 159 },
  ]

  const maxValue = 800

  return (
    <Card className="shadow-lg border-slate-200">
      <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 flex flex-row items-center justify-between">
        <CardTitle className="text-slate-800">Recrutements par Motif</CardTitle>
        <span className="text-sm text-slate-600">2025 vs 2024</span>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-6">
          {motifs.map((motif) => (
            <div key={motif.name}>
              <div className="text-sm font-medium text-slate-700 mb-2">{motif.name}</div>
              <div className="flex gap-4 items-center">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-16 text-xs text-slate-600">2025</div>
                    <div className="flex-1 bg-slate-100 rounded-full h-8 overflow-hidden">
                      <div
                        className="h-full bg-emerald-600 flex items-center justify-end pr-2"
                        style={{ width: `${(motif.value2025 / maxValue) * 100}%` }}
                      >
                        <span className="text-white text-xs font-semibold">{motif.value2025}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-16 text-xs text-slate-600">2024</div>
                    <div className="flex-1 bg-slate-100 rounded-full h-8 overflow-hidden">
                      <div
                        className="h-full bg-cyan-600 flex items-center justify-end pr-2"
                        style={{ width: `${(motif.value2024 / maxValue) * 100}%` }}
                      >
                        <span className="text-white text-xs font-semibold">{motif.value2024}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-6 mt-6 pt-6 border-t border-slate-200">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-cyan-600 rounded" />
            <span className="text-sm text-slate-700">2024</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-emerald-600 rounded" />
            <span className="text-sm text-slate-700">2025</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

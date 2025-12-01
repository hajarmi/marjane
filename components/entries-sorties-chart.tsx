import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function EntriesSortiesChart() {
  const months = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sept", "Oct", "Nov", "Déc"]
  const entries = [185, 195, 205, 210, 260, 245, 230, 195, 185, 165, 175, 155]
  const exits = [145, 160, 175, 165, 185, 178, 195, 192, 188, 172, 158, 145]

  const maxValue = Math.max(...entries, ...exits)

  return (
    <Card className="shadow-lg border-slate-200">
      <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 flex flex-row items-center justify-between">
        <CardTitle className="text-slate-800">Entrées vs Sorties (Mensuel)</CardTitle>
        <span className="text-sm text-slate-600">Derniers 12 mois</span>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="flex items-end justify-between gap-2 h-64">
          {months.map((month, idx) => {
            const entryHeight = (entries[idx] / maxValue) * 100
            const exitHeight = (exits[idx] / maxValue) * 100

            return (
              <div key={month} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex gap-1 items-end" style={{ height: "200px" }}>
                  <div
                    className="flex-1 bg-green-600 rounded-t transition-all hover:bg-green-700"
                    style={{ height: `${entryHeight}%` }}
                    title={`Entrées: ${entries[idx]}`}
                  />
                  <div
                    className="flex-1 bg-red-400 rounded-t transition-all hover:bg-red-500"
                    style={{ height: `${exitHeight}%` }}
                    title={`Sorties: ${exits[idx]}`}
                  />
                </div>
                <span className="text-xs text-slate-600">{month}</span>
              </div>
            )
          })}
        </div>

        <div className="flex justify-center gap-6 mt-6">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-600 rounded" />
            <span className="text-sm text-slate-700">Entrées</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-400 rounded" />
            <span className="text-sm text-slate-700">Sorties</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

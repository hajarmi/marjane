import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function EffectifsTable() {
  const data = [
    { niveau: "Enseigne", year2025: 450, year2024: 480, variation: -6.25 },
    { niveau: "Établissement", year2025: 2850, year2024: 2950, variation: -3.39 },
    { niveau: "Centre de coût", year2025: 4783, year2024: 4889, variation: -2.16 },
  ]

  return (
    <Card className="shadow-lg border-slate-200">
      <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50">
        <CardTitle className="text-slate-800">Effectifs Actifs par Niveau</CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="font-semibold">Niveau</TableHead>
              <TableHead className="text-right font-semibold">2025</TableHead>
              <TableHead className="text-right font-semibold">2024</TableHead>
              <TableHead className="text-right font-semibold">Variation %</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row) => (
              <TableRow key={row.niveau}>
                <TableCell className="font-medium text-slate-700">{row.niveau}</TableCell>
                <TableCell className="text-right font-semibold text-slate-800">
                  {row.year2024.toLocaleString()}
                </TableCell>
                <TableCell className="text-right text-slate-600">{row.year2024.toLocaleString()}</TableCell>
                <TableCell className="text-right">
                  <span className="inline-flex items-center text-green-600 font-semibold">
                    {row.variation > 0 ? "+" : ""}
                    {row.variation}%
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

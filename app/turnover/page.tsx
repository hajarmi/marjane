"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { KpiCard } from "@/components/kpi-card"
import { TurnoverHierarchy } from "@/components/turnover-hierarchy"
import { RefreshCw, TrendingUp, Users, LogIn, LogOut } from "lucide-react"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
} from "recharts"

const turnoverMensuelData = [
  { mois: "Jan", turnover: 18.5, effectif: 8100, entrees: 95, sorties: 120 },
  { mois: "Fév", turnover: 19.2, effectif: 8075, entrees: 110, sorties: 135 },
  { mois: "Mar", turnover: 19.8, effectif: 8050, entrees: 105, sorties: 145 },
  { mois: "Avr", turnover: 18.9, effectif: 8010, entrees: 125, sorties: 130 },
  { mois: "Mai", turnover: 20.1, effectif: 8005, entrees: 118, sorties: 140 },
  { mois: "Juin", turnover: 21.3, effectif: 7983, entrees: 98, sorties: 155 },
  { mois: "Juil", turnover: 19.7, effectif: 7926, entrees: 132, sorties: 138 },
  { mois: "Août", turnover: 18.4, effectif: 7920, entrees: 119, sorties: 125 },
  { mois: "Sept", turnover: 20.6, effectif: 7914, entrees: 128, sorties: 142 },
  { mois: "Oct", turnover: 21.2, effectif: 7900, entrees: 135, sorties: 148 },
  { mois: "Nov", turnover: 19.8, effectif: 7887, entrees: 145, sorties: 132 },
  { mois: "Déc", turnover: 18.9, effectif: 7900, entrees: 137, sorties: 124 },
]

const evolution5YearsData = [
  { annee: "2021", turnover: 17.8, tauxEntrees: 19.2, tauxSorties: 18.5 },
  { annee: "2022", turnover: 18.5, tauxEntrees: 19.8, tauxSorties: 17.9 },
  { annee: "2023", turnover: 19.2, tauxEntrees: 20.1, tauxSorties: 18.7 },
  { annee: "2024", turnover: 19.09, tauxEntrees: 20.0, tauxSorties: 18.6 },
  { annee: "2025", turnover: 20.45, tauxEntrees: 20.8, tauxSorties: 19.7 },
]

const genderData = [
  { name: "Hommes", value: 21.3, color: "#3b82f6" },
  { name: "Femmes", value: 19.1, color: "#ec4899" },
]

const ageDistributionData = [
  { range: "18-25", turnover: 32.5 },
  { range: "26-35", turnover: 24.8 },
  { range: "36-45", turnover: 18.2 },
  { range: "46-55", turnover: 14.6 },
  { range: "56+", turnover: 9.8 },
]

const ancienneteData = [
  { range: "0-1 an", turnover: 45.2 },
  { range: "1-3 ans", turnover: 28.5 },
  { range: "3-5 ans", turnover: 18.3 },
  { range: "5-10 ans", turnover: 12.1 },
  { range: "10+ ans", turnover: 6.8 },
]

const recruitmentMotifData = [
  { motif: "Croissance", y2025: 650, y2024: 580 },
  { motif: "Remplacement", y2025: 580, y2024: 610 },
  { motif: "Saisonnier", y2025: 280, y2024: 260 },
  { motif: "Autre", y2025: 169, y2024: 176 },
]

const departureMotifData = [
  { motif: "Démission", y2025: 600, y2024: 570 },
  { motif: "Fin de CDD", y2025: 380, y2024: 350 },
  { motif: "Licenciement", y2025: 280, y2024: 320 },
  { motif: "Retraite", y2025: 150, y2024: 130 },
  { motif: "Mutation externe", y2025: 100, y2024: 80 },
  { motif: "Abandon de poste", y2025: 84, y2024: 53 },
]

const contractTypeData = [
  { name: "CDI", value: 15.2, color: "#3b82f6" },
  { name: "CDD", value: 38.5, color: "#10b981" },
  { name: "Intérim", value: 52.3, color: "#f97316" },
  { name: "ANAPEC", value: 41.7, color: "#8b5cf6" },
  { name: "Stage", value: 68.9, color: "#ec4899" },
]

const niveauPosteData = [
  { niveau: "Cadre", y2025: 12.8, y2024: 11.5 },
  { niveau: "Agent de Maîtrise", y2025: 18.6, y2024: 17.2 },
  { niveau: "Employé", y2025: 23.4, y2024: 21.8 },
]

const maxAge = Math.max(...ageDistributionData.map((d) => d.turnover))
const maxAnciennete = Math.max(...ancienneteData.map((d) => d.turnover))

export default function TurnoverPage() {
  return (
    <div className="flex-1 bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 min-h-screen p-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-800 mb-2">Turnover</h1>
          <p className="text-slate-600">Analyse détaillée du turnover et de la rotation du personnel</p>
        </div>
        <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-lg shadow-md">
          <span className="text-sm text-slate-600"></span>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-800">Frontline/Hajar.mira</span>
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
              HM
            </div>
          </div>
        </div>
      </div>

      {/* Filtres */}
      <div className="mb-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg shadow-lg p-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-4">
          <div>
            <label className="text-xs font-medium text-white mb-2 block">Année</label>
            <Select defaultValue="2025">
              <SelectTrigger className="bg-white border-blue-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2025">2025</SelectItem>
                <SelectItem value="2024">2024</SelectItem>
                <SelectItem value="2023">2023</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-xs font-medium text-white mb-2 block">Mois</label>
            <Select defaultValue="all">
              <SelectTrigger className="bg-white border-blue-200">
                <SelectValue placeholder="Tout" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tout</SelectItem>
                <SelectItem value="jan">Janvier</SelectItem>
                <SelectItem value="fev">Février</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-xs font-medium text-white mb-2 block">Enseigne</label>
            <Select defaultValue="all">
              <SelectTrigger className="bg-white border-blue-200">
                <SelectValue placeholder="Tout" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tout</SelectItem>
                <SelectItem value="marjane">Marjane</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-xs font-medium text-white mb-2 block">Établissement</label>
            <Select defaultValue="all">
              <SelectTrigger className="bg-white border-blue-200">
                <SelectValue placeholder="Tout" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tout</SelectItem>
                <SelectItem value="casablanca">Casablanca</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-xs font-medium text-white mb-2 block">Centre de coût</label>
            <Select defaultValue="all">
              <SelectTrigger className="bg-white border-blue-200">
                <SelectValue placeholder="Tout" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tout</SelectItem>
                <SelectItem value="operations">Opérations</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-xs font-medium text-white mb-2 block">Classification</label>
            <Select defaultValue="all">
              <SelectTrigger className="bg-white border-blue-200">
                <SelectValue placeholder="Tout" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tout</SelectItem>
                <SelectItem value="cadre">Cadre</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-xs font-medium text-white mb-2 block">Contrat</label>
            <Select defaultValue="all">
              <SelectTrigger className="bg-white border-blue-200">
                <SelectValue placeholder="Tout" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tout</SelectItem>
                <SelectItem value="cdi">CDI</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Cartes KPI */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <KpiCard title="Turnover Global" value={20.45} previousValue={19.09} unit="%" icon={RefreshCw} trend="up" />
        <KpiCard title="Taux d'Entrées" value={20.8} previousValue={20.0} unit="%" icon={LogIn} trend="up" />
        <KpiCard title="Taux de Sorties" value={19.7} previousValue={19.1} unit="%" icon={LogOut} trend="up" />
        <KpiCard title="Effectif Moyen" value={8041} previousValue={8134} unit="" icon={Users} trend="down" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <Card className="shadow-md hover:shadow-xl transition-shadow duration-300 border-0 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-800 to-blue-700 text-white p-4">
            <div className="flex items-center justify-between mb-2">
              <CardTitle className="text-sm font-medium text-blue-100">Variation du Turnover</CardTitle>
              <TrendingUp className="h-5 w-5 text-blue-200" />
            </div>
            <div className="text-4xl font-bold">+7.16%</div>
            <div className="text-xs text-blue-200 mt-1">2025 vs 2024</div>
          </div>
          <CardContent className="bg-white p-4">
            <div className="flex items-center justify-between text-sm text-slate-600">
              <span>20.45% en 2025</span>
              <span className="text-slate-800 font-semibold">vs 19.09% en 2024</span>
            </div>
          </CardContent>
        </Card>

        <KpiCard title="Entrées Totales" value={1679} previousValue={1626} unit="" icon={LogIn} trend="up" />
        <KpiCard title="Départs Totaux" value={1594} previousValue={1503} unit="" icon={LogOut} trend="up" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card className="shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader>
            <CardTitle>Évolution du Turnover (5 années)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={evolution5YearsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="annee" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: "#fff", border: "1px solid #e2e8f0", borderRadius: "8px" }} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="turnover"
                  stroke="#dc2626"
                  strokeWidth={3}
                  name="Turnover Global (%)"
                  dot={{ r: 5, fill: "#dc2626" }}
                />
                <Line
                  type="monotone"
                  dataKey="tauxSorties"
                  stroke="#f97316"
                  strokeWidth={2}
                  name="Taux de Sorties (%)"
                  dot={{ r: 4, fill: "#f97316" }}
                />
                <Line
                  type="monotone"
                  dataKey="tauxEntrees"
                  stroke="#10b981"
                  strokeWidth={2}
                  name="Taux d'Entrées (%)"
                  dot={{ r: 4, fill: "#10b981" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader>
            <CardTitle>Turnover Mensuel (12 mois)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <ComposedChart data={turnoverMensuelData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="mois" stroke="#64748b" fontSize={10} />
                <YAxis yAxisId="left" stroke="#64748b" fontSize={12} label={{ value: "Turnover (%)", angle: -90 }} />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="#64748b"
                  fontSize={12}
                  label={{ value: "Effectif", angle: 90 }}
                />
                <Tooltip contentStyle={{ backgroundColor: "#fff", border: "1px solid #e2e8f0", borderRadius: "8px" }} />
                <Legend />
                <Bar yAxisId="left" dataKey="turnover" fill="#dc2626" name="Turnover (%)" radius={[8, 8, 0, 0]} />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="effectif"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  name="Effectif Moyen"
                  dot={{ r: 4 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Hiérarchie du Turnover */}
      <div className="mb-8">
        <TurnoverHierarchy />
      </div>

      {/* Turnover par Profil */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Turnover par Profil</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Parité H/F */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle>Parité H/F</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center mb-4">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={genderData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {genderData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: "#3b82f6" }} />
                    <span className="text-sm text-slate-700">Hommes</span>
                  </div>
                  <span className="font-semibold text-slate-800">21.3%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: "#ec4899" }} />
                    <span className="text-sm text-slate-700">Femmes</span>
                  </div>
                  <span className="font-semibold text-slate-800">19.1%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Turnover par Age */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle>Turnover par Age Group</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {ageDistributionData.map((item, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-slate-700">{item.range}</span>
                      <span className="text-sm font-semibold text-slate-800">{item.turnover}%</span>
                    </div>
                    <div className="w-full bg-blue-100 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full transition-all duration-500"
                        style={{ width: `${(item.turnover / maxAge) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Turnover par Ancienneté */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle>Turnover par Ancienneté</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {ancienneteData.map((item, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-slate-700">{item.range}</span>
                      <span className="text-sm font-semibold text-slate-800">{item.turnover}%</span>
                    </div>
                    <div className="w-full bg-blue-100 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-purple-500 to-purple-600 h-full rounded-full transition-all duration-500"
                        style={{ width: `${(item.turnover / maxAnciennete) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Analyse Entrées & Sorties */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Analyse Entrées & Sorties</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recrutements par Motif */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle>Recrutements par Motif</CardTitle>
              <p className="text-sm text-slate-500">2025 vs 2024</p>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={recruitmentMotifData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis type="number" stroke="#64748b" fontSize={12} />
                  <YAxis type="category" dataKey="motif" stroke="#64748b" fontSize={12} width={100} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#fff", border: "1px solid #e2e8f0", borderRadius: "8px" }}
                  />
                  <Legend />
                  <Bar dataKey="y2025" fill="#10b981" name="2025" radius={[0, 8, 8, 0]} />
                  <Bar dataKey="y2024" fill="#6ee7b7" name="2024" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Départs par Motif */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle>Départs par Motif</CardTitle>
              <p className="text-sm text-slate-500">2025 vs 2024</p>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={departureMotifData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis type="number" stroke="#64748b" fontSize={12} />
                  <YAxis type="category" dataKey="motif" stroke="#64748b" fontSize={12} width={120} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#fff", border: "1px solid #e2e8f0", borderRadius: "8px" }}
                  />
                  <Legend />
                  <Bar dataKey="y2025" fill="#dc2626" name="2025" radius={[0, 8, 8, 0]} />
                  <Bar dataKey="y2024" fill="#f87171" name="2024" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Turnover par Type et Niveau */}
      <div className="mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Par Type de Contrat */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle>Turnover par Type de Contrat</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={contractTypeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}%`}
                  >
                    {contractTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-4 mt-4">
                {contractTypeData.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-slate-700">
                      {item.name}: <span className="font-semibold">{item.value}%</span>
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Par Niveau de Poste */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle>Turnover par Niveau de Poste</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={niveauPosteData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="niveau" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#fff", border: "1px solid #e2e8f0", borderRadius: "8px" }}
                  />
                  <Legend />
                  {/* 2025 en rouge foncé */}
                  <Bar dataKey="y2025" fill="#dc2626" name="2025" radius={[8, 8, 0, 0]} />
                  {/* 2024 en rouge clair */}
                  <Bar dataKey="y2024" fill="#f87171" name="2024" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Tendance (2 dernières années) */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle>Tendance (2 dernières années)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={turnoverMensuelData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="mois" stroke="#64748b" fontSize={10} />
                  <YAxis stroke="#64748b" fontSize={12} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#fff", border: "1px solid #e2e8f0", borderRadius: "8px" }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="turnover"
                    stroke="#dc2626"
                    strokeWidth={2}
                    name="Turnover %"
                    dot={{ r: 3, fill: "#dc2626" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

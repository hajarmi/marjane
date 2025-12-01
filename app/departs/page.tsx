"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { KpiCard } from "@/components/kpi-card"
import { DepartureHierarchy } from "@/components/departure-hierarchy"
import { LogOut, TrendingDown, Percent, BarChart3 } from "lucide-react"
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
} from "recharts"

const departuresMotifData = [
  { motif: "Démission", y2025: 650, y2024: 580 },
  { motif: "Fin de CDD", y2025: 420, y2024: 450 },
  { motif: "Licenciement", y2025: 280, y2024: 310 },
  { motif: "Retraite", y2025: 150, y2024: 140 },
  { motif: "Mutation externe", y2025: 70, y2024: 65 },
  { motif: "Abandon de poste", y2025: 24, y2024: 28 },
]

const departuresMensuellesData = [
  { mois: "Jan", y2025: 120, y2024: 115 },
  { mois: "Fév", y2025: 135, y2024: 125 },
  { mois: "Mar", y2025: 145, y2024: 140 },
  { mois: "Avr", y2025: 130, y2024: 138 },
  { mois: "Mai", y2025: 140, y2024: 132 },
  { mois: "Juin", y2025: 155, y2024: 148 },
  { mois: "Juil", y2025: 138, y2024: 142 },
  { mois: "Août", y2025: 125, y2024: 135 },
  { mois: "Sept", y2025: 142, y2024: 138 },
  { mois: "Oct", y2025: 148, y2024: 145 },
  { mois: "Nov", y2025: 132, y2024: 140 },
  { mois: "Déc", y2025: 124, y2024: 125 },
]

const genderData = [
  { name: "Hommes", value: 58.2, color: "#3b82f6" },
  { name: "Femmes", value: 41.8, color: "#ec4899" },
]

const ageDistributionData = [
  { range: "18-25", nombre: 280, percentage: 17.6 },
  { range: "26-35", nombre: 520, percentage: 32.6 },
  { range: "36-45", nombre: 450, percentage: 28.2 },
  { range: "46-55", nombre: 280, percentage: 17.6 },
  { range: "56+", nombre: 64, percentage: 4.0 },
]

const ancienneteData = [
  { range: "0-1 an", nombre: 480, percentage: 30.1 },
  { range: "1-3 ans", nombre: 420, percentage: 26.4 },
  { range: "3-5 ans", nombre: 350, percentage: 22.0 },
  { range: "5-10 ans", nombre: 260, percentage: 16.3 },
  { range: "10+ ans", nombre: 84, percentage: 5.3 },
]

const contractTypeData = [
  { name: "CDI", value: 780, color: "#3b82f6" },
  { name: "CDD", value: 520, color: "#10b981" },
  { name: "Intérim", value: 195, color: "#f97316" },
  { name: "ANAPEC", value: 68, color: "#8b5cf6" },
  { name: "Stage", value: 31, color: "#ec4899" },
]

const niveauPosteData = [
  { niveau: "Cadre", y2025: 280, y2024: 265 },
  { niveau: "Agent de Maîtrise", y2025: 520, y2024: 495 },
  { niveau: "Employé", y2025: 794, y2024: 813 },
]

const evolution5YearsData = [
  { annee: "2021", departs: 1420 },
  { annee: "2022", departs: 1380 },
  { annee: "2023", departs: 1450 },
  { annee: "2024", departs: 1573 },
  { annee: "2025", departs: 1594 },
]

const maxAge = Math.max(...ageDistributionData.map((d) => d.nombre))
const maxAnciennete = Math.max(...ancienneteData.map((d) => d.nombre))

export default function DepartsPage() {
  return (
    <div className="flex-1 bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 min-h-screen p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-800 mb-2">Départs</h1>
          <p className="text-slate-600">Analyse détaillée des départs et de leur impact sur l'organisation</p>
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
                <SelectItem value="mar">Mars</SelectItem>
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
                <SelectItem value="acima">Acima</SelectItem>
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
                <SelectItem value="marrakech">Marrakech</SelectItem>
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
                <SelectItem value="ventes">Ventes</SelectItem>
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
                <SelectItem value="maitrise">Agent de maîtrise</SelectItem>
                <SelectItem value="employe">Employé</SelectItem>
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
                <SelectItem value="cdd">CDD</SelectItem>
                <SelectItem value="stage">Stage</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <KpiCard title="Départs Totaux" value={1594} previousValue={1503} unit="" icon={LogOut} trend="up" />
        <KpiCard title="Taux de Sortie" value={19.7} previousValue={19.1} unit="%" icon={TrendingDown} trend="up" />
        <KpiCard title="Turnover Départs" value={20.45} previousValue={19.09} unit="%" icon={Percent} trend="up" />
        <Card className="shadow-md hover:shadow-xl transition-shadow duration-300 border-0 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-800 to-blue-700 text-white p-4">
            <div className="flex items-center justify-between mb-2">
              <CardTitle className="text-sm font-medium text-blue-100">Variation des Départs</CardTitle>
              <BarChart3 className="h-5 w-5 text-blue-200" />
            </div>
            <div className="text-4xl font-bold">+6.05%</div>
            <div className="text-xs text-blue-200 mt-1">2025 vs 2024</div>
          </div>
          <CardContent className="bg-white p-4">
            <div className="flex items-center justify-between text-sm text-slate-600">
              <span>1594 en 2025</span>
              <span className="text-slate-800 font-semibold">vs 1503 en 2024</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card className="shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader>
            <CardTitle>Départs par Motif (2025 vs 2024)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={departuresMotifData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" stroke="#64748b" fontSize={12} />
                <YAxis dataKey="motif" type="category" stroke="#64748b" fontSize={12} width={150} />
                <Tooltip contentStyle={{ backgroundColor: "#fff", border: "1px solid #e2e8f0", borderRadius: "8px" }} />
                <Legend />
                <Bar dataKey="y2025" fill="#3b82f6" name="2025" radius={[0, 8, 8, 0]} />
                <Bar dataKey="y2024" fill="#60a5fa" name="2024" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader>
            <CardTitle>Départs Mensuels (Janvier - Décembre)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={departuresMensuellesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="mois" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: "#fff", border: "1px solid #e2e8f0", borderRadius: "8px" }} />
                <Legend />
                <Bar dataKey="y2025" fill="#dc2626" name="2025" radius={[8, 8, 0, 0]} />
                <Bar dataKey="y2024" fill="#f87171" name="2024" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="mb-8">
        <DepartureHierarchy />
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Profil des Départs</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Parité H/F */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle>Parité H/F des Départs</CardTitle>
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
                  <span className="font-semibold text-slate-800">58.2%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: "#ec4899" }} />
                    <span className="text-sm text-slate-700">Femmes</span>
                  </div>
                  <span className="font-semibold text-slate-800">41.8%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Distribution par Âge */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle>Distribution par Âge</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {ageDistributionData.map((item, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-slate-700">{item.range}</span>
                      <span className="text-sm font-semibold text-slate-800">
                        {item.nombre} ({item.percentage}%)
                      </span>
                    </div>
                    <div className="w-full bg-blue-100 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full transition-all duration-500"
                        style={{ width: `${(item.nombre / maxAge) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Ancienneté au Départ */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle>Ancienneté au Départ</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {ancienneteData.map((item, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-slate-700">{item.range}</span>
                      <span className="text-sm font-semibold text-slate-800">
                        {item.nombre} ({item.percentage}%)
                      </span>
                    </div>
                    <div className="w-full bg-blue-100 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-purple-500 to-purple-600 h-full rounded-full transition-all duration-500"
                        style={{ width: `${(item.nombre / maxAnciennete) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle>Départs par Type de Contrat</CardTitle>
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
                    label={({ name, value }) => `${name}: ${value}`}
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
                      {item.name}: <span className="font-semibold">{item.value}</span>
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle>Départs par Niveau de Poste</CardTitle>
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
                  <Bar dataKey="y2025" fill="#dc2626" name="2025" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="y2024" fill="#f87171" name="2024" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Évolution des Départs sur 5 ans */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle>Évolution des Départs (5 ans)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={evolution5YearsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="annee" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#fff", border: "1px solid #e2e8f0", borderRadius: "8px" }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="departs"
                    stroke="#dc2626"
                    strokeWidth={3}
                    name="Départs Totaux"
                    dot={{ r: 5, fill: "#dc2626" }}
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

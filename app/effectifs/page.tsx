"use client"

import { Users, DollarSign, Calendar, Briefcase, FileText, Clock, GraduationCap } from "lucide-react"
import { KpiCard } from "@/components/kpi-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { HierarchyDrilldown } from "@/components/hierarchy-drilldown"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

export default function EffectifsPage() {
  const evolutionMensuelleData = [
    { mois: "Jan 23", y2024: 7650, y2025: 7850 },
    { mois: "Fév 23", y2024: 7680, y2025: 7920 },
    { mois: "Mar 23", y2024: 7720, y2025: 8000 },
    { mois: "Avr 23", y2024: 7750, y2025: 8050 },
    { mois: "Mai 23", y2024: 7780, y2025: 8083 },
    { mois: "Juin 23", y2024: 7800, y2025: 8100 },
    { mois: "Juil 23", y2024: 7820, y2025: 8150 },
    { mois: "Août 23", y2024: 7850, y2025: 8120 },
    { mois: "Sep 23", y2024: 7870, y2025: 8200 },
    { mois: "Oct 23", y2024: 7900, y2025: 8250 },
    { mois: "Nov 23", y2024: 7920, y2025: 8300 },
    { mois: "Déc 23", y2024: 7876, y2025: 8350 },
  ]

  const evolutionAnnuelleData = [
    { annee: "2021", effectifs: 7200 },
    { annee: "2022", effectifs: 7450 },
    { annee: "2023", effectifs: 7650 },
    { annee: "2024", effectifs: 7876 },
    { annee: "2025", effectifs: 8083 },
  ]

  const effectifsParNiveauData = [
    { niveau: "Enseigne", y2025: 450, y2024: 480, variation: -6.25 },
    { niveau: "Établissement", y2025: 2850, y2024: 2950, variation: -3.39 },
    { niveau: "Centre de coût", y2025: 4783, y2024: 4889, variation: -2.16 },
  ]

  const contractDistributionData = [
    { name: "CDI", value: 5200, color: "#3b82f6" },
    { name: "CDD", value: 2100, color: "#10b981" },
    { name: "Intérim", value: 783, color: "#f59e0b" },
    { name: "Stages", value: 383, color: "#8b5cf6" },
  ]

  const ageDistributionData = [
    { range: "18-25", nombre: 1200, percentage: 14.8 },
    { range: "26-35", nombre: 2800, percentage: 34.6 },
    { range: "36-45", nombre: 2400, percentage: 29.7 },
    { range: "46-55", nombre: 1300, percentage: 16.1 },
    { range: "56+", nombre: 383, percentage: 4.8 },
  ]

  const ancienneteData = [
    { range: "0-1 an", nombre: 1250, percentage: 15.5 },
    { range: "1-3 ans", nombre: 2100, percentage: 26.0 },
    { range: "3-5 ans", nombre: 1800, percentage: 22.3 },
    { range: "5-10 ans", nombre: 1650, percentage: 20.4 },
    { range: "10+ ans", nombre: 1283, percentage: 15.9 },
  ]

  const maxAge = Math.max(...ageDistributionData.map((d) => d.nombre))
  const maxAnciennete = Math.max(...ancienneteData.map((d) => d.nombre))

  return (
    <div className="flex-1 bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 min-h-screen p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-800 mb-2">Effectifs</h1>
          <p className="text-slate-600">Analyse détaillée de la structure et de l'évolution des effectifs</p>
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
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <KpiCard
          title="Effectif Total"
          value={8083}
          previousValue={7876}
          unit=""
          icon={Users}
          trend="up"
          sparklineData={[7650, 7720, 7800, 7920, 8083]}
        />
        <KpiCard
          title="Effectif Payé"
          value={8000}
          previousValue={7805}
          unit=""
          icon={DollarSign}
          trend="up"
          sparklineData={[7600, 7700, 7800, 7900, 8000]}
        />
        <KpiCard
          title="Âge Moyen"
          value={34.5}
          previousValue={33.8}
          unit="ans"
          icon={Calendar}
          trend="up"
          sparklineData={[32.5, 33.0, 33.5, 34.0, 34.5]}
        />
        <Card className="shadow-md hover:shadow-xl transition-shadow duration-300 border-0 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-800 to-blue-700 text-white p-4">
            <div className="flex items-center justify-between mb-2">
              <CardTitle className="text-sm font-medium text-blue-100">Parité H/F</CardTitle>
              <Users className="h-5 w-5 text-blue-200" />
            </div>
            <div className="flex items-center gap-4">
              <div>
                <div className="text-3xl font-bold">60.4%</div>
                <div className="text-xs text-blue-200">Hommes</div>
              </div>
              <div className="text-2xl text-blue-300">/</div>
              <div>
                <div className="text-3xl font-bold">39.6%</div>
                <div className="text-xs text-blue-200">Femmes</div>
              </div>
            </div>
          </div>
          <CardContent className="bg-white p-4">
            <div className="flex items-center justify-between text-sm text-slate-600">
              <span>vs 2024</span>
              <span className="text-slate-800">61.2% / 38.8%</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="shadow-md hover:shadow-xl transition-shadow duration-300 border-0 overflow-hidden">
          <CardContent className="p-6 bg-white">
            <div className="flex items-center justify-between mb-4">
              <CardTitle className="text-sm font-medium text-slate-700">Effectifs CDI</CardTitle>
              <Briefcase className="h-5 w-5 text-blue-600" />
            </div>
            <div className="text-4xl font-bold text-slate-800 mb-2">5,200</div>
            <div className="text-sm text-slate-600">64.4% du total</div>
          </CardContent>
        </Card>
        <Card className="shadow-md hover:shadow-xl transition-shadow duration-300 border-0 overflow-hidden">
          <CardContent className="p-6 bg-white">
            <div className="flex items-center justify-between mb-4">
              <CardTitle className="text-sm font-medium text-slate-700">Effectifs CDD</CardTitle>
              <FileText className="h-5 w-5 text-green-600" />
            </div>
            <div className="text-4xl font-bold text-slate-800 mb-2">2,100</div>
            <div className="text-sm text-slate-600">26.0% du total</div>
          </CardContent>
        </Card>
        <Card className="shadow-md hover:shadow-xl transition-shadow duration-300 border-0 overflow-hidden">
          <CardContent className="p-6 bg-white">
            <div className="flex items-center justify-between mb-4">
              <CardTitle className="text-sm font-medium text-slate-700">Effectifs Intérim</CardTitle>
              <Clock className="h-5 w-5 text-orange-600" />
            </div>
            <div className="text-4xl font-bold text-slate-800 mb-2">783</div>
            <div className="text-sm text-slate-600">9.7% du total</div>
          </CardContent>
        </Card>
        <Card className="shadow-md hover:shadow-xl transition-shadow duration-300 border-0 overflow-hidden">
          <CardContent className="p-6 bg-white">
            <div className="flex items-center justify-between mb-4">
              <CardTitle className="text-sm font-medium text-slate-700">Effectifs Stagiaires</CardTitle>
              <GraduationCap className="h-5 w-5 text-purple-600" />
            </div>
            <div className="text-4xl font-bold text-slate-800 mb-2">383</div>
            <div className="text-sm text-slate-600">4.7% du total</div>
          </CardContent>
        </Card>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Structure</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <HierarchyDrilldown />

          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Poids par Type de Contrat</span>
                <span className="text-sm font-normal text-slate-500">2024</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={contractDistributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {contractDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-4 mt-4">
                {contractDistributionData.map((item, index) => (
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
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Démographie</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle>Parité H/F</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center mb-4">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: "Hommes", value: 60.4, color: "#3b82f6" },
                        { name: "Femmes", value: 39.6, color: "#ec4899" },
                      ]}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      <Cell fill="#3b82f6" />
                      <Cell fill="#ec4899" />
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
                  <span className="font-semibold text-slate-800">60.4%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: "#ec4899" }} />
                    <span className="text-sm text-slate-700">Femmes</span>
                  </div>
                  <span className="font-semibold text-slate-800">39.6%</span>
                </div>
              </div>
            </CardContent>
          </Card>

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

          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle>Distribution par Ancienneté</CardTitle>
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
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Évolution</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle>Évolution Mensuelle (24 mois)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={evolutionMensuelleData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="mois" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#fff", border: "1px solid #e2e8f0", borderRadius: "8px" }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="y2024" stroke="#3b82f6" strokeWidth={2} name="2024" dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="y2025" stroke="#10b981" strokeWidth={2} name="2025" dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle>Évolution Annuelle (5 ans)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={evolutionAnnuelleData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="annee" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#fff", border: "1px solid #e2e8f0", borderRadius: "8px" }}
                  />
                  <Bar dataKey="effectifs" fill="#3b82f6" name="Effectifs" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

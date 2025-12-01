"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { KpiCard } from "@/components/kpi-card"
import { EntryHierarchy } from "@/components/entry-hierarchy"
import { UserPlus, TrendingUp, Award, Users, ArrowRightLeft, Building2 } from "lucide-react"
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

const entreesMotifData = [
  { motif: "Recrutement externe", y2025: 680, y2024: 625 },
  { motif: "Mutation interne", y2025: 320, y2024: 285 },
  { motif: "Titularisation", y2025: 95, y2024: 88 },
  { motif: "Retour congé longue durée", y2025: 45, y2024: 38 },
  { motif: "Reprise après absence", y2025: 28, y2024: 24 },
  { motif: "Fin période essai validée", y2025: 152, y2024: 142 },
  { motif: "Autre", y2025: 359, y2024: 424 },
]

const entreesMensuellesData = [
  { mois: "Jan", y2025: 145, y2024: 138 },
  { mois: "Fév", y2025: 138, y2024: 142 },
  { mois: "Mar", y2025: 152, y2024: 148 },
  { mois: "Avr", y2025: 148, y2024: 145 },
  { mois: "Mai", y2025: 135, y2024: 128 },
  { mois: "Juin", y2025: 142, y2024: 135 },
  { mois: "Juil", y2025: 128, y2024: 132 },
  { mois: "Août", y2025: 118, y2024: 125 },
  { mois: "Sept", y2025: 165, y2024: 152 },
  { mois: "Oct", y2025: 158, y2024: 148 },
  { mois: "Nov", y2025: 142, y2024: 138 },
  { mois: "Déc", y2025: 108, y2024: 95 },
]

const genderData = [
  { name: "Hommes", value: 62.3, color: "#3b82f6" },
  { name: "Femmes", value: 37.7, color: "#ec4899" },
]

const ageDistributionData = [
  { range: "18-25", nombre: 520, percentage: 30.9 },
  { range: "26-35", nombre: 685, percentage: 40.8 },
  { range: "36-45", nombre: 328, percentage: 19.5 },
  { range: "46-55", nombre: 118, percentage: 7.0 },
  { range: "56+", nombre: 28, percentage: 1.7 },
]

const contractTypeData = [
  { name: "CDI", value: 420, color: "#3b82f6" },
  { name: "CDD", value: 875, color: "#10b981" },
  { name: "Intérim", value: 245, color: "#f97316" },
  { name: "ANAPEC", value: 82, color: "#8b5cf6" },
  { name: "Stage", value: 57, color: "#ec4899" },
]

const entreesParTypeData = [
  { type: "Recrutement externe", nombre: 680 },
  { type: "Mobilités internes", nombre: 320 },
  { type: "Titularisations", nombre: 95 },
  { type: "Retours de congé", nombre: 45 },
  { type: "Autres", nombre: 539 },
]

const niveauPosteData = [
  { niveau: "Cadre", y2025: 185, y2025: 168 },
  { niveau: "Agent de Maîtrise", y2025: 428, y2024: 395 },
  { niveau: "Employé", y2025: 1066, y2024: 1063 },
]

const evolution5YearsData = [
  { annee: "2021", entrees: 1485 },
  { annee: "2022", entrees: 1520 },
  { annee: "2023", entrees: 1458 },
  { annee: "2024", entrees: 1626 },
  { annee: "2025", entrees: 1679 },
]

const maxAge = Math.max(...ageDistributionData.map((d) => d.nombre))

export default function EntreesPage() {
  return (
    <div className="flex-1 bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 min-h-screen p-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-800 mb-2">Entrées</h1>
          <p className="text-slate-600">Analyse détaillée des recrutements et nouvelles arrivées</p>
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

      {/* Filter Bar */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-600 rounded-lg shadow-lg p-4 mb-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-3">
          <div className="space-y-1">
            <label className="text-xs text-white/90 font-medium">Année</label>
            <Select defaultValue="2025">
              <SelectTrigger className="bg-white border-0 shadow-sm h-9">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2025">2025</SelectItem>
                <SelectItem value="2024">2024</SelectItem>
                <SelectItem value="2023">2023</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <label className="text-xs text-white/90 font-medium">Mois</label>
            <Select defaultValue="all">
              <SelectTrigger className="bg-white border-0 shadow-sm h-9">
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
          <div className="space-y-1">
            <label className="text-xs text-white/90 font-medium">Enseigne</label>
            <Select defaultValue="all">
              <SelectTrigger className="bg-white border-0 shadow-sm h-9">
                <SelectValue placeholder="Tout" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tout</SelectItem>
                <SelectItem value="marjane">Marjane</SelectItem>
                <SelectItem value="acima">Acima</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <label className="text-xs text-white/90 font-medium">Établissement</label>
            <Select defaultValue="all">
              <SelectTrigger className="bg-white border-0 shadow-sm h-9">
                <SelectValue placeholder="Tout" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tout</SelectItem>
                <SelectItem value="marrakech">Marrakech</SelectItem>
                <SelectItem value="casablanca">Casablanca</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <label className="text-xs text-white/90 font-medium">Centre de coût</label>
            <Select defaultValue="all">
              <SelectTrigger className="bg-white border-0 shadow-sm h-9">
                <SelectValue placeholder="Tout" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tout</SelectItem>
                <SelectItem value="operations">Opérations</SelectItem>
                <SelectItem value="ventes">Ventes</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <label className="text-xs text-white/90 font-medium">Classification</label>
            <Select defaultValue="all">
              <SelectTrigger className="bg-white border-0 shadow-sm h-9">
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
          <div className="space-y-1">
            <label className="text-xs text-white/90 font-medium">Contrat</label>
            <Select defaultValue="all">
              <SelectTrigger className="bg-white border-0 shadow-sm h-9">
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

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
        <KpiCard title="Entrées Totales" value={1679} previousValue={1626} unit="" icon={UserPlus} trend="up" />
        <KpiCard title="Recrutements Externes" value={680} previousValue={625} unit="" icon={Users} trend="up" />
        <KpiCard title="Titularisations" value={95} previousValue={88} unit="" icon={Award} trend="up" />
        <KpiCard title="Taux d'Entrées" value={20.8} previousValue={20.1} unit="%" icon={TrendingUp} trend="up" />
        <KpiCard
          title="Mobilité Inter-Magasins"
          value={320}
          previousValue={285}
          unit=""
          icon={ArrowRightLeft}
          trend="up"
        />
        <KpiCard title="Mobilité Inter-Enseignes" value={85} previousValue={78} unit="" icon={Building2} trend="up" />
      </div>

      {/* Entrées par Motif and Entrées Mensuelles */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card className="shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader>
            <CardTitle>Entrées par Motif (2025 vs 2024)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={entreesMotifData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" stroke="#64748b" fontSize={12} />
                <YAxis dataKey="motif" type="category" stroke="#64748b" fontSize={12} width={180} />
                <Tooltip contentStyle={{ backgroundColor: "#fff", border: "1px solid #e2e8f0", borderRadius: "8px" }} />
                <Legend />
                <Bar dataKey="y2025" fill="#10b981" name="2025" radius={[0, 8, 8, 0]} />
                <Bar dataKey="y2024" fill="#6ee7b7" name="2024" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader>
            <CardTitle>Entrées Mensuelles (Janvier - Décembre)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={entreesMensuellesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="mois" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: "#fff", border: "1px solid #e2e8f0", borderRadius: "8px" }} />
                <Legend />
                <Bar dataKey="y2025" fill="#10b981" name="2025" radius={[8, 8, 0, 0]} />
                <Bar dataKey="y2024" fill="#6ee7b7" name="2024" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Entrées par Hiérarchie */}
      <div className="mb-8">
        <EntryHierarchy />
      </div>

      {/* Profil des Nouvelles Entrées */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Profil des Nouvelles Entrées</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Parité H/F */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle>Parité H/F des Entrées</CardTitle>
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
                  <span className="font-semibold text-slate-800">62.3%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: "#ec4899" }} />
                    <span className="text-sm text-slate-700">Femmes</span>
                  </div>
                  <span className="font-semibold text-slate-800">37.7%</span>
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

          {/* Type de Contrats */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle>Type de Contrats</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={contractTypeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {contractTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {contractTypeData.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-xs text-slate-700">
                      {item.name}: <span className="font-semibold">{item.value}</span>
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Entrées par Type + Niveau de Poste + Évolution sur 5 ans */}
      <div className="mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Entrées par Type */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle>Entrées par Type</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={entreesParTypeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="type" stroke="#64748b" fontSize={11} angle={-15} textAnchor="end" height={80} />
                  <YAxis stroke="#64748b" fontSize={12} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#fff", border: "1px solid #e2e8f0", borderRadius: "8px" }}
                  />
                  <Bar dataKey="nombre" fill="#10b981" name="Nombre d'Entrées" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Entrées par Niveau de Poste */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle>Entrées par Niveau de Poste</CardTitle>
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
                  <Bar dataKey="y2025" fill="#10b981" name="2025" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="y2024" fill="#6ee7b7" name="2024" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Évolution sur 5 ans */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle>Évolution des Recrutements (5 ans)</CardTitle>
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
                    dataKey="entrees"
                    stroke="#10b981"
                    strokeWidth={3}
                    name="Entrées Totales"
                    dot={{ r: 5, fill: "#10b981" }}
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

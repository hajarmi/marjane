"use client"
import {
  Users,
  UserPlus,
  UserMinus,
  TrendingUp,
  UserCheck,
  DollarSign,
  Repeat,
  ArrowRight,
  Building2,
  FileText,
  BarChart3,
} from "lucide-react"
import { KpiCard } from "@/components/kpi-card"
import { FilterBar } from "@/components/filter-bar"
import { GenderDistribution } from "@/components/gender-distribution"
import { AgeDistribution } from "@/components/age-distribution"
import { ContractDistribution } from "@/components/contract-distribution"
import { EffectifsTable } from "@/components/effectifs-table"
import { TurnoverChart } from "@/components/turnover-chart"
import { EntriesSortiesChart } from "@/components/entries-sorties-chart"
import { RecruitmentMotifChart } from "@/components/recruitment-motif-chart"
import { DepartureMotifChart } from "@/components/departure-motif-chart"

export default function OverviewPage() {
  const currentYear = 2025
  const previousYear = 2024

  return (
    <div className="bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 min-h-screen p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-800 mb-2">Overview</h1>
          <p className="text-slate-600">
            Vue d'ensemble des indicateurs RH - Données {currentYear}
          </p>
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

      <FilterBar />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 mt-8">
        <KpiCard
          title="Effectifs Total"
          value={8083}
          previousValue={7876}
          unit=""
          icon={Users}
          trend="up"
          sparklineData={[7650, 7720, 7800, 7920, 8083]}
        />
        <KpiCard
          title="Recrutements"
          value={1679}
          previousValue={1626}
          unit=""
          icon={UserPlus}
          trend="up"
          sparklineData={[1500, 1550, 1600, 1640, 1679]}
        />
        <KpiCard
          title="Départs"
          value={1594}
          previousValue={1503}
          unit=""
          icon={UserMinus}
          trend="up"
          sparklineData={[1400, 1450, 1480, 1520, 1594]}
        />
        <KpiCard title="Turnover" value={20.45} previousValue={19.09} unit="%" icon={TrendingUp} trend="up" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        <KpiCard
          title="Titularisations"
          value={95}
          previousValue={82}
          unit=""
          icon={UserCheck}
          trend="up"
          sparklineData={[65, 72, 80, 88, 95]}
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
        <KpiCard title="Taux d'Entrées" value={20.8} previousValue={20.6} unit="%" icon={ArrowRight} trend="up" />
        <KpiCard title="Taux de Sorties" value={19.7} previousValue={19.1} unit="%" icon={UserMinus} trend="up" />
        <KpiCard title="Variabilisation" value={23.21} previousValue={23.61} unit="%" icon={BarChart3} trend="down" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <KpiCard
          title="Mobilité Intra-Magasins"
          value={320}
          previousValue={285}
          unit="mouvements"
          icon={Repeat}
          trend="up"
        />
        <KpiCard
          title="Mobilité Inter-Enseignes"
          value={85}
          previousValue={78}
          unit="mouvements"
          icon={Building2}
          trend="up"
        />
        <KpiCard title="Recrutements Externes" value={1450} previousValue={1398} unit="" icon={UserPlus} trend="up" />
        <KpiCard title="Changements de Contrats" value={142} previousValue={135} unit="" icon={FileText} trend="up" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
        <ContractDistribution />
        <GenderDistribution />
        <AgeDistribution />
        <EffectifsTable />
      </div>

      <div className="mb-8">
        <h3 className="text-2xl font-bold text-slate-800 mb-6">Analyses Principales</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <TurnoverChart />
          <EntriesSortiesChart />
          <RecruitmentMotifChart />
          <DepartureMotifChart />
        </div>
      </div>
    </div>
  )
}

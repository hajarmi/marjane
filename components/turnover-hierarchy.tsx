"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronDown, ChevronRight, Building2, Store, Briefcase } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"

interface CostCenter {
  id: number
  name: string
  turnover2025: number
  turnover2024: number
  departs2025: number
  effectif2024: number
}

interface Etablissement {
  id: number
  name: string
  turnover2025: number
  turnover2024: number
  departs2025: number
  effectif2024: number
  costCenters: CostCenter[]
}

interface Enseigne {
  id: number
  name: string
  type: string
  turnover2025: number
  turnover2024: number
  departs2025: number
  effectif2024: number
  etablissements: Etablissement[]
}

const hierarchyData: Enseigne[] = [
  {
    id: 1,
    name: "Marjane",
    type: "(Hypermarché)",
    turnover2025: 18.5,
    turnover2024: 17.2,
    departs2025: 986,
    effectif2025: 5328,
    etablissements: [
      {
        id: 11,
        name: "Casabla Californie",
        turnover2025: 18.5,
        turnover2024: 17.2,
        departs2025: 986,
        effectif2025: 5328,
        costCenters: [
          { id: 111, name: "CAISSES", turnover2025: 22.1, turnover2024: 20.5, departs2025: 188, effectif2025: 850 },
          { id: 112, name: "BOULANGI", turnover2025: 16.8, turnover2024: 15.2, departs2025: 41, effectif2025: 245 },
          { id: 113, name: "DECORATION", turnover2025: 19.3, turnover2024: 17.8, departs2025: 81, effectif2025: 420 },
          { id: 114, name: "TEXTILE", turnover2025: 20.5, turnover2024: 19.1, departs2025: 139, effectif2025: 680 },
          {
            id: 115,
            name: "CONTRÔLE DE GESTION",
            turnover2025: 12.4,
            turnover2024: 11.8,
            departs2025: 43,
            effectif2025: 350,
          },
          { id: 116, name: "RH", turnover2025: 9.8, turnover2024: 9.2, departs2025: 69, effectif2025: 700 },
        ],
      },
    ],
  },
  {
    id: 2,
    name: "Marjane Market",
    type: "(Supermarché)",
    turnover2025: 22.8,
    turnover2024: 21.5,
    departs2025: 608,
    effectif2025: 2667,
    etablissements: [
      {
        id: 21,
        name: "Rabat",
        turnover2025: 22.8,
        turnover2024: 21.5,
        departs2025: 608,
        effectif2025: 2667,
        costCenters: [
          { id: 211, name: "CAISSES", turnover2025: 28.5, turnover2024: 26.8, departs2025: 142, effectif2025: 498 },
          { id: 212, name: "FRAIS", turnover2025: 21.2, turnover2024: 19.8, departs2025: 85, effectif2025: 401 },
          { id: 213, name: "EPICERIE", turnover2025: 19.8, turnover2024: 18.5, departs2025: 109, effectif2025: 550 },
          { id: 214, name: "ACCUEIL", turnover2025: 23.5, turnover2024: 22.1, departs2025: 94, effectif2025: 400 },
        ],
      },
    ],
  },
]

export function TurnoverHierarchy() {
  const [expandedEnseignes, setExpandedEnseignes] = useState<Set<number>>(new Set())
  const [expandedEtablissements, setExpandedEtablissements] = useState<Set<number>>(new Set())
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set())

  const toggleEnseigne = (id: number) => {
    const newExpanded = new Set(expandedEnseignes)
    if (newExpanded.has(id)) {
      newExpanded.delete(id)
    } else {
      newExpanded.add(id)
    }
    setExpandedEnseignes(newExpanded)
  }

  const toggleEtablissement = (id: number) => {
    const newExpanded = new Set(expandedEtablissements)
    if (newExpanded.has(id)) {
      newExpanded.delete(id)
    } else {
      newExpanded.add(id)
    }
    setExpandedEtablissements(newExpanded)
  }

  const toggleSelection = (key: string) => {
    const newSelected = new Set(selectedItems)
    if (newSelected.has(key)) {
      newSelected.delete(key)
    } else {
      newSelected.add(key)
    }
    setSelectedItems(newSelected)
  }

  const calculateTotals = () => {
    let totalDeparts = 0
    let totalEffectif = 0

    hierarchyData.forEach((enseigne) => {
      const enseigneKey = `enseigne-${enseigne.id}`
      if (selectedItems.has(enseigneKey)) {
        totalDeparts += enseigne.departs2024
        totalEffectif += enseigne.effectif2024
        return
      }

      enseigne.etablissements.forEach((etab) => {
        const etabKey = `etablissement-${etab.id}`
        if (selectedItems.has(etabKey)) {
          totalDeparts += etab.departs2024
          totalEffectif += etab.effectif2024
          return
        }

        etab.costCenters.forEach((cc) => {
          const ccKey = `costcenter-${cc.id}`
          if (selectedItems.has(ccKey)) {
            totalDeparts += cc.departs2024
            totalEffectif += cc.effectif2024
          }
        })
      })
    })

    const turnover = totalEffectif > 0 ? ((totalDeparts / totalEffectif) * 100).toFixed(2) : "0.00"
    return { totalDeparts, totalEffectif, turnover }
  }

  const totals = calculateTotals()

  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow h-[500px] max-h-[500px] overflow-hidden flex flex-col">
      <CardHeader className="flex-shrink-0">
        <CardTitle>Turnover par Hiérarchie - Vue Drill-Down</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 min-h-0 flex flex-col p-0">
        {/* Header */}
        <div className="flex-shrink-0 bg-gradient-to-r from-slate-700 to-slate-600 text-white sticky top-0 z-10">
          <div className="grid grid-cols-12 gap-2 px-4 py-3 text-sm font-semibold">
            <div className="col-span-1"></div>
            <div className="col-span-5">Niveau</div>
            <div className="col-span-2 text-center">Turnover 2025</div>
            <div className="col-span-2 text-center">Départs 2025</div>
            <div className="col-span-2 text-center">Variation %</div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-scroll p-4">
          <div className="space-y-2">
            {hierarchyData.map((enseigne) => {
              const isExpanded = expandedEnseignes.has(enseigne.id)
              const enseigneKey = `enseigne-${enseigne.id}`
              const isSelected = selectedItems.has(enseigneKey)
              const variation = (
                ((enseigne.turnover2025 - enseigne.turnover2024) / enseigne.turnover2024) *
                100
              ).toFixed(2)

              return (
                <div key={enseigne.id}>
                  {/* Enseigne Row */}
                  <div className="bg-blue-50 hover:bg-blue-100 rounded-lg p-3 transition-colors border border-blue-200">
                    <div className="grid grid-cols-12 gap-2 items-center">
                      <div className="col-span-1 flex items-center gap-2">
                        <Checkbox checked={isSelected} onCheckedChange={() => toggleSelection(enseigneKey)} />
                        <button onClick={() => toggleEnseigne(enseigne.id)} className="focus:outline-none">
                          {isExpanded ? (
                            <ChevronDown className="h-5 w-5 text-blue-700" />
                          ) : (
                            <ChevronRight className="h-5 w-5 text-blue-700" />
                          )}
                        </button>
                      </div>
                      <div className="col-span-5 flex items-center gap-2">
                        <Building2 className="h-5 w-5 text-blue-600" />
                        <div>
                          <span className="font-semibold text-slate-800">{enseigne.name}</span>
                          <span className="text-sm text-slate-600 ml-1">{enseigne.type}</span>
                        </div>
                      </div>
                      <div className="col-span-2 text-center font-bold text-blue-700">{enseigne.turnover2025}%</div>
                      <div className="col-span-2 text-center text-slate-700">{enseigne.departs2025}</div>
                      <div className="col-span-2 text-center">
                        <span
                          className={`font-semibold px-2 py-1 rounded text-sm ${
                            Number.parseFloat(variation) >= 0 ? "text-red-600 bg-red-50" : "text-green-600 bg-green-50"
                          }`}
                        >
                          {Number.parseFloat(variation) >= 0 ? "+" : ""}
                          {variation}%
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Etablissements */}
                  {isExpanded &&
                    enseigne.etablissements.map((etab) => {
                      const isEtabExpanded = expandedEtablissements.has(etab.id)
                      const etabKey = `etablissement-${etab.id}`
                      const isEtabSelected = selectedItems.has(etabKey)
                      const etabVariation = (
                        ((etab.turnover2025 - etab.turnover2024) / etab.turnover2024) *
                        100
                      ).toFixed(2)

                      return (
                        <div key={etab.id} className="ml-8 mt-2">
                          <div className="bg-green-50 hover:bg-green-100 rounded-lg p-3 transition-colors border border-green-200">
                            <div className="grid grid-cols-12 gap-2 items-center">
                              <div className="col-span-1 flex items-center gap-2">
                                <Checkbox checked={isEtabSelected} onCheckedChange={() => toggleSelection(etabKey)} />
                                <button onClick={() => toggleEtablissement(etab.id)} className="focus:outline-none">
                                  {isEtabExpanded ? (
                                    <ChevronDown className="h-4 w-4 text-green-700" />
                                  ) : (
                                    <ChevronRight className="h-4 w-4 text-green-700" />
                                  )}
                                </button>
                              </div>
                              <div className="col-span-5 flex items-center gap-2">
                                <Store className="h-4 w-4 text-green-600" />
                                <span className="font-medium text-slate-700">{etab.name}</span>
                              </div>
                              <div className="col-span-2 text-center font-semibold text-green-700">
                                {etab.turnover2024}%
                              </div>
                              <div className="col-span-2 text-center text-slate-700">{etab.departs2025}</div>
                              <div className="col-span-2 text-center">
                                <span
                                  className={`font-semibold px-2 py-1 rounded text-sm ${
                                    Number.parseFloat(etabVariation) >= 0
                                      ? "text-red-600 bg-red-50"
                                      : "text-green-600 bg-green-50"
                                  }`}
                                >
                                  {Number.parseFloat(etabVariation) >= 0 ? "+" : ""}
                                  {etabVariation}%
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Cost Centers */}
                          {isEtabExpanded &&
                            etab.costCenters.map((cc) => {
                              const ccKey = `costcenter-${cc.id}`
                              const isCCSelected = selectedItems.has(ccKey)
                              const ccVariation = (
                                ((cc.turnover2025 - cc.turnover2024) / cc.turnover2024) *
                                100
                              ).toFixed(2)

                              return (
                                <div key={cc.id} className="ml-8 mt-2">
                                  <div className="bg-orange-50 hover:bg-orange-100 rounded-lg p-2 transition-colors border border-orange-200">
                                    <div className="grid grid-cols-12 gap-2 items-center">
                                      <div className="col-span-1 flex items-center gap-2">
                                        <Checkbox
                                          checked={isCCSelected}
                                          onCheckedChange={() => toggleSelection(ccKey)}
                                        />
                                      </div>
                                      <div className="col-span-5 flex items-center gap-2">
                                        <Briefcase className="h-4 w-4 text-orange-600" />
                                        <span className="text-sm text-slate-700">{cc.name}</span>
                                      </div>
                                      <div className="col-span-2 text-center text-sm font-semibold text-orange-700">
                                        {cc.turnover2025}%
                                      </div>
                                      <div className="col-span-2 text-center text-sm text-slate-700">
                                        {cc.departs2025}
                                      </div>
                                      <div className="col-span-2 text-center">
                                        <span
                                          className={`text-xs font-semibold px-2 py-1 rounded ${
                                            Number.parseFloat(ccVariation) >= 0
                                              ? "text-red-600 bg-red-50"
                                              : "text-green-600 bg-green-50"
                                          }`}
                                        >
                                          {Number.parseFloat(ccVariation) >= 0 ? "+" : ""}
                                          {ccVariation}%
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )
                            })}
                        </div>
                      )
                    })}
                </div>
              )
            })}
          </div>
        </div>

        {/* Total Row - Fixed at bottom */}
        <div className="flex-shrink-0 bg-slate-800 text-white border-t-2 border-slate-600">
          <div className="grid grid-cols-12 gap-2 px-4 py-4 font-bold">
            <div className="col-span-6 text-lg">TOTAL SÉLECTIONNÉ</div>
            <div className="col-span-2 text-center text-lg">{totals.turnover}%</div>
            <div className="col-span-2 text-center text-lg">{totals.totalDeparts}</div>
            <div className="col-span-2 text-center text-sm text-slate-300">Effectif: {totals.totalEffectif}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

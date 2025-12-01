"use client"

import type React from "react"

import { useState, useMemo } from "react"
import { ChevronRight, ChevronDown, Building2, Store, Briefcase } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"

interface CentreCoût {
  nom: string
  effectifN: number
  effectifN1: number
}

interface Etablissement {
  nom: string
  effectifN: number
  effectifN1: number
  centresCout: CentreCoût[]
}

interface Enseigne {
  nom: string
  effectifN: number
  effectifN1: number
  etablissements: Etablissement[]
}

const hierarchyData: Enseigne[] = [
  {
    nom: "Marjane (Hypermarché)",
    effectifN: 3245,
    effectifN1: 3456,
    etablissements: [
      {
        nom: "Casablanca Californie",
        effectifN: 3245,
        effectifN1: 3456,
        centresCout: [
          { nom: "CAISSES", effectifN: 850, effectifN1: 920 },
          { nom: "BOULANGERIE", effectifN: 245, effectifN1: 256 },
          { nom: "DECORATION", effectifN: 420, effectifN1: 398 },
          { nom: "TEXTILE", effectifN: 680, effectifN1: 712 },
          { nom: "CONTRÔLE DE GESTION", effectifN: 350, effectifN1: 370 },
          { nom: "RH", effectifN: 700, effectifN1: 800 },
        ],
      },
    ],
  },
  {
    nom: "Marjane Market (Supermarché)",
    effectifN: 2890,
    effectifN1: 2723,
    etablissements: [
      {
        nom: "Rabat Agdal",
        effectifN: 1645,
        effectifN1: 1589,
        centresCout: [
          { nom: "CAISSES", effectifN: 520, effectifN1: 498 },
          { nom: "FRAIS", effectifN: 380, effectifN1: 365 },
          { nom: "FRUITS & LÉGUMES", effectifN: 295, effectifN1: 289 },
          { nom: "PRODUITS SECS", effectifN: 450, effectifN1: 437 },
        ],
      },
      {
        nom: "Rabat Yacoub El Mansour",
        effectifN: 1245,
        effectifN1: 1134,
        centresCout: [
          { nom: "ACCUEIL", effectifN: 320, effectifN1: 298 },
          { nom: "HYGIÈNE", effectifN: 425, effectifN1: 396 },
          { nom: "ULTRA FRAIS", effectifN: 500, effectifN1: 440 },
        ],
      },
    ],
  },
  {
    nom: "Electroplanet",
    effectifN: 1948,
    effectifN1: 1897,
    etablissements: [
      {
        nom: "Marrakech Guéliz",
        effectifN: 1948,
        effectifN1: 1897,
        centresCout: [
          { nom: "VENTE", effectifN: 850, effectifN1: 820 },
          { nom: "SAV", effectifN: 498, effectifN1: 477 },
          { nom: "CAISSES", effectifN: 600, effectifN1: 600 },
        ],
      },
    ],
  },
]

export function HierarchyDrilldown() {
  const [expandedEnseignes, setExpandedEnseignes] = useState<Set<number>>(new Set())
  const [expandedEtablissements, setExpandedEtablissements] = useState<Set<string>>(new Set())
  const [selectedItems, setSelectedItems] = useState<Set<string>>(
    new Set(
      hierarchyData.flatMap((enseigne, enseigneIndex) => [
        `enseigne-${enseigneIndex}`,
        ...enseigne.etablissements.flatMap((_, etablissementIndex) => [
          `etablissement-${enseigneIndex}-${etablissementIndex}`,
          ...enseigne.etablissements[etablissementIndex].centresCout.map(
            (_, centreIndex) => `centre-${enseigneIndex}-${etablissementIndex}-${centreIndex}`,
          ),
        ]),
      ]),
    ),
  )

  const totals = useMemo(() => {
    let totalN = 0
    let totalN1 = 0

    hierarchyData.forEach((enseigne, enseigneIndex) => {
      if (selectedItems.has(`enseigne-${enseigneIndex}`)) {
        totalN += enseigne.effectifN
        totalN1 += enseigne.effectifN1
      }
    })

    const variation = totalN1 !== 0 ? ((totalN - totalN1) / totalN1) * 100 : 0

    return { totalN, totalN1, variation }
  }, [selectedItems])

  const toggleSelection = (key: string, e: React.MouseEvent) => {
    e.stopPropagation()
    const newSelected = new Set(selectedItems)
    if (newSelected.has(key)) {
      newSelected.delete(key)
    } else {
      newSelected.add(key)
    }
    setSelectedItems(newSelected)
  }

  const toggleEnseigne = (index: number) => {
    const newExpanded = new Set(expandedEnseignes)
    if (newExpanded.has(index)) {
      newExpanded.delete(index)
      const key = `${index}`
      const toRemove = Array.from(expandedEtablissements).filter((k) => k.startsWith(key))
      toRemove.forEach((k) => expandedEtablissements.delete(k))
    } else {
      newExpanded.add(index)
    }
    setExpandedEnseignes(newExpanded)
  }

  const toggleEtablissement = (enseigneIndex: number, etablissementIndex: number) => {
    const key = `${enseigneIndex}-${etablissementIndex}`
    const newExpanded = new Set(expandedEtablissements)
    if (newExpanded.has(key)) {
      newExpanded.delete(key)
    } else {
      newExpanded.add(key)
    }
    setExpandedEtablissements(newExpanded)
  }

  const calculateVariation = (n: number, n1: number) => {
    const variation = ((n - n1) / n1) * 100
    return variation
  }

  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow h-[500px] max-h-[500px] flex flex-col overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 flex-shrink-0">
        <CardTitle className="text-xl">Effectifs Actifs par Niveau - Vue Hiérarchique</CardTitle>
      </CardHeader>
      <CardContent className="p-0 flex-1 min-h-0 flex flex-col overflow-hidden">
        <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-slate-100 border-b border-slate-200 font-semibold text-sm text-slate-700 flex-shrink-0">
          <div className="col-span-5">Niveau</div>
          <div className="col-span-2 text-right">Effectif 2025</div>
          <div className="col-span-2 text-right">Effectif 2024</div>
          <div className="col-span-3 text-right">Variation %</div>
        </div>

        <div className="divide-y divide-slate-100 overflow-y-auto flex-1 min-h-0">
          {hierarchyData.map((enseigne, enseigneIndex) => {
            const isEnseigneExpanded = expandedEnseignes.has(enseigneIndex)
            const variationEnseigne = calculateVariation(enseigne.effectifN, enseigne.effectifN1)
            const enseigneKey = `enseigne-${enseigneIndex}`

            return (
              <div key={enseigneIndex}>
                {/* Ligne Enseigne */}
                <div
                  className="grid grid-cols-12 gap-4 px-6 py-4 hover:bg-blue-50 cursor-pointer transition-colors group"
                  onClick={() => toggleEnseigne(enseigneIndex)}
                >
                  <div className="col-span-5 flex items-center gap-3">
                    <Checkbox
                      checked={selectedItems.has(enseigneKey)}
                      onCheckedChange={(checked) => {
                        const newSelected = new Set(selectedItems)
                        if (checked) {
                          newSelected.add(enseigneKey)
                        } else {
                          newSelected.delete(enseigneKey)
                        }
                        setSelectedItems(newSelected)
                      }}
                      onClick={(e) => e.stopPropagation()}
                      className="border-2"
                    />
                    <div className="flex items-center justify-center w-6 h-6 text-slate-600 group-hover:text-blue-600 transition-colors">
                      {isEnseigneExpanded ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                    </div>
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-md">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <span className="font-semibold text-slate-800 text-base">{enseigne.nom}</span>
                  </div>
                  <div className="col-span-2 text-right">
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-lg font-bold text-base">
                      {enseigne.effectifN.toLocaleString()}
                    </span>
                  </div>
                  <div className="col-span-2 text-right text-slate-600 font-medium">
                    {enseigne.effectifN1.toLocaleString()}
                  </div>
                  <div className="col-span-3 text-right">
                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg font-bold text-base ${
                        variationEnseigne >= 0 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                      }`}
                    >
                      {variationEnseigne >= 0 ? "+" : ""}
                      {variationEnseigne.toFixed(2)}%
                    </span>
                  </div>
                </div>

                {/* Établissements */}
                {isEnseigneExpanded && (
                  <div className="bg-slate-50">
                    {enseigne.etablissements.map((etablissement, etablissementIndex) => {
                      const isEtablissementExpanded = expandedEtablissements.has(
                        `${enseigneIndex}-${etablissementIndex}`,
                      )
                      const variationEtablissement = calculateVariation(
                        etablissement.effectifN,
                        etablissement.effectifN1,
                      )
                      const etablissementKey = `etablissement-${enseigneIndex}-${etablissementIndex}`

                      return (
                        <div key={etablissementIndex}>
                          {/* Ligne Établissement */}
                          <div
                            className="grid grid-cols-12 gap-4 px-6 py-3 hover:bg-blue-50 cursor-pointer transition-colors group"
                            onClick={() => toggleEtablissement(enseigneIndex, etablissementIndex)}
                          >
                            <div className="col-span-5 flex items-center gap-3 pl-12">
                              <Checkbox
                                checked={selectedItems.has(etablissementKey)}
                                onCheckedChange={(checked) => {
                                  const newSelected = new Set(selectedItems)
                                  if (checked) {
                                    newSelected.add(etablissementKey)
                                  } else {
                                    newSelected.delete(etablissementKey)
                                  }
                                  setSelectedItems(newSelected)
                                }}
                                onClick={(e) => e.stopPropagation()}
                                className="border-2"
                              />
                              <div className="flex items-center justify-center w-6 h-6 text-slate-600 group-hover:text-blue-600 transition-colors">
                                {isEtablissementExpanded ? (
                                  <ChevronDown className="w-4 h-4" />
                                ) : (
                                  <ChevronRight className="w-4 h-4" />
                                )}
                              </div>
                              <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br from-green-500 to-green-600 text-white shadow-md">
                                <Store className="w-4 h-4" />
                              </div>
                              <span className="font-semibold text-slate-700">{etablissement.nom}</span>
                            </div>
                            <div className="col-span-2 text-right">
                              <span className="inline-block px-2 py-1 bg-green-100 text-green-800 rounded font-semibold">
                                {etablissement.effectifN.toLocaleString()}
                              </span>
                            </div>
                            <div className="col-span-2 text-right text-slate-600 font-medium">
                              {etablissement.effectifN1.toLocaleString()}
                            </div>
                            <div className="col-span-3 text-right">
                              <span
                                className={`inline-flex items-center gap-1 px-2 py-1 rounded font-semibold ${
                                  variationEtablissement >= 0
                                    ? "bg-green-100 text-green-700"
                                    : "bg-red-100 text-red-700"
                                }`}
                              >
                                {variationEtablissement >= 0 ? "+" : ""}
                                {variationEtablissement.toFixed(2)}%
                              </span>
                            </div>
                          </div>

                          {/* Centres de coût */}
                          {isEtablissementExpanded && (
                            <div className="bg-white border-l-2 border-blue-200 ml-12">
                              {etablissement.centresCout.map((centre, centreIndex) => {
                                const variationCentre = calculateVariation(centre.effectifN, centre.effectifN1)
                                const centreKey = `centre-${enseigneIndex}-${etablissementIndex}-${centreIndex}`

                                return (
                                  <div
                                    key={centreIndex}
                                    className="grid grid-cols-12 gap-4 px-6 py-3 hover:bg-slate-50 transition-colors"
                                  >
                                    <div className="col-span-5 flex items-center gap-3 pl-12">
                                      <Checkbox
                                        checked={selectedItems.has(centreKey)}
                                        onCheckedChange={(checked) => {
                                          const newSelected = new Set(selectedItems)
                                          if (checked) {
                                            newSelected.add(centreKey)
                                          } else {
                                            newSelected.delete(centreKey)
                                          }
                                          setSelectedItems(newSelected)
                                        }}
                                        className="border-2"
                                      />
                                      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-orange-400 to-orange-500 text-white shadow">
                                        <Briefcase className="w-4 h-4" />
                                      </div>
                                      <span className="text-slate-700 text-sm">{centre.nom}</span>
                                    </div>
                                    <div className="col-span-2 text-right">
                                      <span className="inline-block px-2 py-1 bg-orange-50 text-orange-800 rounded font-semibold text-sm">
                                        {centre.effectifN.toLocaleString()}
                                      </span>
                                    </div>
                                    <div className="col-span-2 text-right text-slate-600 text-sm">
                                      {centre.effectifN1.toLocaleString()}
                                    </div>
                                    <div className="col-span-3 text-right">
                                      <span
                                        className={`inline-flex items-center gap-1 px-2 py-1 rounded text-sm font-semibold ${
                                          variationCentre >= 0 ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
                                        }`}
                                      >
                                        {variationCentre >= 0 ? "+" : ""}
                                        {variationCentre.toFixed(2)}%
                                      </span>
                                    </div>
                                  </div>
                                )
                              })}
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-gradient-to-r from-slate-700 to-slate-800 border-t-2 border-slate-300 font-bold text-white flex-shrink-0">
          <div className="col-span-5">
            <span className="text-lg">TOTAL GÉNÉRAL</span>
          </div>
          <div className="col-span-2 text-right">
            <span className="inline-block px-3 py-1 bg-white text-slate-800 rounded-lg font-bold text-lg">
              {totals.totalN.toLocaleString()}
            </span>
          </div>
          <div className="col-span-2 text-right">
            <span className="inline-block px-3 py-1 bg-slate-600 text-white rounded-lg font-bold text-base">
              {totals.totalN1.toLocaleString()}
            </span>
          </div>
          <div className="col-span-3 text-right">
            <span
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg font-bold text-lg ${
                totals.variation >= 0 ? "bg-green-500 text-white" : "bg-red-500 text-white"
              }`}
            >
              {totals.variation >= 0 ? "+" : ""}
              {totals.variation.toFixed(2)}%
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

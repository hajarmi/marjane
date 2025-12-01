"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronRight, ChevronDown, Building2, Store, Briefcase } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"

interface CostCenter {
  id: number
  name: string
  entrees2025: number
  entrees2024: number
}

interface Establishment {
  id: number
  name: string
  entrees2025: number
  entrees2024: number
  costCenters: CostCenter[]
}

interface Brand {
  id: number
  name: string
  entrees2025: number
  entrees2024: number
  establishments: Establishment[]
}

const hierarchyData: Brand[] = [
  {
    id: 1,
    name: "Marjane (Hypermarché)",
    entrees2025: 1245,
    entrees2024: 1189,
    establishments: [
      {
        id: 1,
        name: "Casabla Californie",
        entrees2025: 1245,
        entrees2024: 1189,
        costCenters: [
          { id: 1, name: "CAISSES", entrees2025: 320, entrees2024: 305 },
          { id: 2, name: "BOULANGI", entrees2025: 98, entrees2024: 92 },
          { id: 3, name: "DECORATION", entrees2025: 145, entrees2024: 138 },
          { id: 4, name: "TEXTILE", entrees2025: 228, entrees2024: 215 },
          { id: 5, name: "CONTRÔLE DE GESTION", entrees2025: 124, entrees2024: 118 },
          { id: 6, name: "RH", entrees2025: 330, entrees2024: 321 },
        ],
      },
    ],
  },
  {
    id: 2,
    name: "Marjane Market (Supermarché)",
    entrees2025: 434,
    entrees2024: 437,
    establishments: [
      {
        id: 2,
        name: "Rabat Agdal",
        entrees2025: 245,
        entrees2024: 238,
        costCenters: [
          { id: 7, name: "CAISSES", entrees2025: 85, entrees2024: 82 },
          { id: 8, name: "FRAIS", entrees2025: 62, entrees2024: 58 },
          { id: 9, name: "ÉPICERIE", entrees2025: 98, entrees2024: 98 },
        ],
      },
      {
        id: 3,
        name: "Marrakech Guéliz",
        entrees2025: 189,
        entrees2024: 199,
        costCenters: [
          { id: 10, name: "CAISSES", entrees2025: 68, entrees2024: 72 },
          { id: 11, name: "BOUCHERIE", entrees2025: 55, entrees2024: 58 },
          { id: 12, name: "FRUITS & LÉGUMES", entrees2025: 66, entrees2024: 69 },
        ],
      },
    ],
  },
]

export function EntryHierarchy() {
  const [expandedBrands, setExpandedBrands] = useState<Set<number>>(new Set())
  const [expandedEstablishments, setExpandedEstablishments] = useState<Set<number>>(new Set())
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set(["all"]))

  const toggleBrand = (brandId: number) => {
    const newSet = new Set(expandedBrands)
    if (newSet.has(brandId)) {
      newSet.delete(brandId)
    } else {
      newSet.add(brandId)
    }
    setExpandedBrands(newSet)
  }

  const toggleEstablishment = (estId: number) => {
    const newSet = new Set(expandedEstablishments)
    if (newSet.has(estId)) {
      newSet.delete(estId)
    } else {
      newSet.add(estId)
    }
    setExpandedEstablishments(newSet)
  }

  const toggleSelection = (id: string) => {
    const newSet = new Set(selectedItems)
    if (id === "all") {
      if (newSet.has("all")) {
        newSet.clear()
      } else {
        newSet.clear()
        newSet.add("all")
      }
    } else {
      newSet.delete("all")
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      if (newSet.size === 0) {
        newSet.add("all")
      }
    }
    setSelectedItems(newSet)
  }

  const calculateTotals = () => {
    let total2025 = 0
    let total2024 = 0

    if (selectedItems.has("all")) {
      hierarchyData.forEach((brand) => {
        total2025 += brand.entrees2025
        total2024 += brand.entrees2024
      })
    } else {
      hierarchyData.forEach((brand) => {
        if (selectedItems.has(`brand-${brand.id}`)) {
          total2025 += brand.entrees2025
          total2024 += brand.entrees2024
        } else {
          brand.establishments.forEach((est) => {
            if (selectedItems.has(`est-${est.id}`)) {
              total2025 += est.entrees2025
              total2024 += est.entrees2024
            } else {
              est.costCenters.forEach((cc) => {
                if (selectedItems.has(`cc-${cc.id}`)) {
                  total2025 += cc.entrees2025
                  total2024 += cc.entrees2024
                }
              })
            }
          })
        }
      })
    }

    const variation = total2024 > 0 ? (((total2025 - total2024) / total2024) * 100).toFixed(2) : "0.00"
    return { total2025, total2024, variation }
  }

  const totals = calculateTotals()

  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow h-[500px] max-h-[500px] overflow-hidden flex flex-col">
      <CardHeader className="bg-gradient-to-r from-blue-700 to-blue-600 text-white">
        <CardTitle className="flex items-center gap-2">
          <Building2 className="h-5 w-5" />
          Entrées Actives par Niveau - Vue Hiérarchique
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 min-h-0 p-0 flex flex-col">
        {/* Table Header - Sticky */}
        <div className="sticky top-0 z-10 bg-slate-100 border-b-2 border-slate-300">
          <div className="grid grid-cols-[40px_1fr_150px_150px_120px] gap-4 px-4 py-3 font-semibold text-slate-700 text-sm">
            <div></div>
            <div>Niveau</div>
            <div className="text-center">Entrées 2025</div>
            <div className="text-center">Entrées 2024</div>
            <div className="text-center">Variation %</div>
          </div>
        </div>

        {/* Table Content - Scrollable */}
        <div className="flex-1 overflow-y-scroll">
          <div className="p-4 space-y-2">
            {hierarchyData.map((brand) => (
              <div key={brand.id}>
                {/* Brand Level */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 hover:bg-blue-100 transition-colors">
                  <div className="grid grid-cols-[40px_1fr_150px_150px_120px] gap-4 items-center">
                    <div className="flex items-center gap-1">
                      <Checkbox
                        checked={selectedItems.has(`brand-${brand.id}`) || selectedItems.has("all")}
                        onCheckedChange={() => toggleSelection(`brand-${brand.id}`)}
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => toggleBrand(brand.id)} className="hover:bg-blue-200 rounded p-1">
                        {expandedBrands.has(brand.id) ? (
                          <ChevronDown className="h-4 w-4 text-blue-700" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-blue-700" />
                        )}
                      </button>
                      <Building2 className="h-5 w-5 text-blue-600" />
                      <span className="font-semibold text-slate-800">{brand.name}</span>
                    </div>
                    <div className="text-center font-bold text-blue-700">{brand.entrees2025}</div>
                    <div className="text-center text-slate-600">{brand.entrees2024}</div>
                    <div className="text-center">
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold ${
                          brand.entrees2025 >= brand.entrees2024
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {(((brand.entrees2025 - brand.entrees2024) / brand.entrees2024) * 100).toFixed(2)}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Establishments */}
                {expandedBrands.has(brand.id) &&
                  brand.establishments.map((est) => (
                    <div key={est.id} className="ml-8 mt-2">
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3 hover:bg-green-100 transition-colors">
                        <div className="grid grid-cols-[40px_1fr_150px_150px_120px] gap-4 items-center">
                          <div className="flex items-center gap-1">
                            <Checkbox
                              checked={selectedItems.has(`est-${est.id}`) || selectedItems.has("all")}
                              onCheckedChange={() => toggleSelection(`est-${est.id}`)}
                            />
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => toggleEstablishment(est.id)}
                              className="hover:bg-green-200 rounded p-1"
                            >
                              {expandedEstablishments.has(est.id) ? (
                                <ChevronDown className="h-4 w-4 text-green-700" />
                              ) : (
                                <ChevronRight className="h-4 w-4 text-green-700" />
                              )}
                            </button>
                            <Store className="h-4 w-4 text-green-600" />
                            <span className="font-medium text-slate-700">{est.name}</span>
                          </div>
                          <div className="text-center font-semibold text-green-700">{est.entrees2025}</div>
                          <div className="text-center text-slate-600">{est.entrees2024}</div>
                          <div className="text-center">
                            <span
                              className={`px-2 py-1 rounded text-xs font-semibold ${
                                est.entrees2025 >= est.entrees2024
                                  ? "bg-green-100 text-green-700"
                                  : "bg-red-100 text-red-700"
                              }`}
                            >
                              {(((est.entrees2025 - est.entrees2024) / est.entrees2024) * 100).toFixed(2)}%
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Cost Centers */}
                      {expandedEstablishments.has(est.id) &&
                        est.costCenters.map((cc) => (
                          <div key={cc.id} className="ml-8 mt-2">
                            <div className="bg-orange-50 border border-orange-200 rounded-lg p-2 hover:bg-orange-100 transition-colors">
                              <div className="grid grid-cols-[40px_1fr_150px_150px_120px] gap-4 items-center">
                                <div className="flex items-center gap-1">
                                  <Checkbox
                                    checked={selectedItems.has(`cc-${cc.id}`) || selectedItems.has("all")}
                                    onCheckedChange={() => toggleSelection(`cc-${cc.id}`)}
                                  />
                                </div>
                                <div className="flex items-center gap-2 ml-6">
                                  <Briefcase className="h-4 w-4 text-orange-600" />
                                  <span className="text-sm text-slate-700">{cc.name}</span>
                                </div>
                                <div className="text-center text-orange-700 font-medium">{cc.entrees2025}</div>
                                <div className="text-center text-slate-600">{cc.entrees2024}</div>
                                <div className="text-center">
                                  <span
                                    className={`px-2 py-1 rounded text-xs font-semibold ${
                                      cc.entrees2025 >= cc.entrees2024
                                        ? "bg-green-100 text-green-700"
                                        : "bg-red-100 text-red-700"
                                    }`}
                                  >
                                    {(((cc.entrees2025 - cc.entrees2024) / cc.entrees2024) * 100).toFixed(2)}%
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  ))}
              </div>
            ))}
          </div>
        </div>

        {/* Total Row - Sticky Bottom */}
        <div className="sticky bottom-0 bg-slate-800 text-white border-t-2 border-slate-700">
          <div className="grid grid-cols-[40px_1fr_150px_150px_120px] gap-4 px-4 py-3 font-bold text-sm">
            <div></div>
            <div>TOTAL GÉNÉRAL</div>
            <div className="text-center text-lg">{totals.total2025}</div>
            <div className="text-center">{totals.total2024}</div>
            <div className="text-center">
              <span
                className={`px-3 py-1 rounded ${
                  Number.parseFloat(totals.variation) >= 0 ? "bg-green-500 text-white" : "bg-red-500 text-white"
                }`}
              >
                {totals.variation}%
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

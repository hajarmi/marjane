"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function FilterBar() {
  return (
    <div className="bg-gradient-to-r from-blue-700 to-blue-600 rounded-lg shadow-lg p-4">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-3">
        {/* Année */}
        <div className="space-y-1">
          <label className="text-xs text-white/90 font-medium">Année</label>
          <Select defaultValue="tout">
            <SelectTrigger className="bg-white border-0 shadow-sm h-9">
              <SelectValue placeholder="Tout" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="tout">Tout</SelectItem>
              <SelectItem value="2025">2025</SelectItem>
              <SelectItem value="2024">2024</SelectItem>
              <SelectItem value="2023">2023</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Mois */}
        <div className="space-y-1">
          <label className="text-xs text-white/90 font-medium">Mois</label>
          <Select defaultValue="tout">
            <SelectTrigger className="bg-white border-0 shadow-sm h-9">
              <SelectValue placeholder="Tout" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="tout">Tout</SelectItem>
              <SelectItem value="jan">Janvier</SelectItem>
              <SelectItem value="feb">Février</SelectItem>
              <SelectItem value="mar">Mars</SelectItem>
              <SelectItem value="apr">Avril</SelectItem>
              <SelectItem value="may">Mai</SelectItem>
              <SelectItem value="jun">Juin</SelectItem>
              <SelectItem value="jul">Juillet</SelectItem>
              <SelectItem value="aug">Août</SelectItem>
              <SelectItem value="sep">Septembre</SelectItem>
              <SelectItem value="oct">Octobre</SelectItem>
              <SelectItem value="nov">Novembre</SelectItem>
              <SelectItem value="dec">Décembre</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Enseigne */}
        <div className="space-y-1">
          <label className="text-xs text-white/90 font-medium">Enseigne</label>
          <Select defaultValue="tout">
            <SelectTrigger className="bg-white border-0 shadow-sm h-9">
              <SelectValue placeholder="Tout" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="tout">Tout</SelectItem>
              <SelectItem value="marjane">Marjane</SelectItem>
              <SelectItem value="acima">Acima</SelectItem>
              <SelectItem value="electroplanet">Electroplanet</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Etablissement */}
        <div className="space-y-1">
          <label className="text-xs text-white/90 font-medium">Etablissement</label>
          <Select defaultValue="tout">
            <SelectTrigger className="bg-white border-0 shadow-sm h-9">
              <SelectValue placeholder="Tout" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="tout">Tout</SelectItem>
              <SelectItem value="casa">Casablanca</SelectItem>
              <SelectItem value="rabat">Rabat</SelectItem>
              <SelectItem value="marrakech">Marrakech</SelectItem>
              <SelectItem value="tanger">Tanger</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-white/90 font-medium">Centre de coût</label>
          <Select defaultValue="tout">
            <SelectTrigger className="bg-white border-0 shadow-sm h-9">
              <SelectValue placeholder="Tout" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="tout">Tout</SelectItem>
              <SelectItem value="operations">Opérations</SelectItem>
              <SelectItem value="ventes">Ventes</SelectItem>
              <SelectItem value="logistique">Logistique</SelectItem>
              <SelectItem value="admin">Administration</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-white/90 font-medium">Classification</label>
          <Select defaultValue="tout">
            <SelectTrigger className="bg-white border-0 shadow-sm h-9">
              <SelectValue placeholder="Tout" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="tout">Tout</SelectItem>
              <SelectItem value="cadre">Cadre</SelectItem>
              <SelectItem value="agent">Agent de maîtrise</SelectItem>
              <SelectItem value="employe">Employé</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Contrat */}
        <div className="space-y-1">
          <label className="text-xs text-white/90 font-medium">Contrat</label>
          <Select defaultValue="tout">
            <SelectTrigger className="bg-white border-0 shadow-sm h-9">
              <SelectValue placeholder="Tout" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="tout">Tout</SelectItem>
              <SelectItem value="cdi">CDI</SelectItem>
              <SelectItem value="cdd">CDD</SelectItem>
              <SelectItem value="stage">Stage</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )
}

import React from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn, formatIndicatorValue } from "@/lib/utils"
import { CAMEL_DIMENSION_ICONS } from "@/lib/camelDimensions"
import type { IndicatorMeta } from "@/services/httpClient"
import type { IndicatorCategory } from "@/data/extendedCatalog"

export interface KPIValues {
  [indicatorId: string]: {
    value: number | null
    prevValue?: number | null
    numerator?: number | null
    denominator?: number | null
  }
}

export const CORE_5_INDICATORS: Array<{
  id: string
  category: IndicatorCategory
  dimension: string
  shortName: string
  colorClass: string
}> = [
  {
    id: "morosidad_cartera_total",
    category: "calidad_de_activos",
    dimension: "1. Calidad de Activos",
    shortName: "Morosidad de Cartera",
    colorClass: "text-amber-600 bg-amber-50"
  },
  {
    id: "solvencia_patrimonial",
    category: "capital",
    dimension: "2. Capital & Solvencia",
    shortName: "Solvencia Patrimonial",
    colorClass: "text-emerald-700 bg-emerald-50"
  },
  {
    id: "roa",
    category: "rentabilidad",
    dimension: "3. Rentabilidad",
    shortName: "Rentabilidad (ROA)",
    colorClass: "text-teal-600 bg-teal-50"
  },
  {
    id: "liquidez_inmediata",
    category: "liquidez",
    dimension: "4. Liquidez",
    shortName: "Liquidez Inmediata",
    colorClass: "text-cyan-600 bg-cyan-50"
  },
  {
    id: "eficiencia_operativa",
    category: "manejo_administrativo",
    dimension: "5. Eficiencia & Gestión",
    shortName: "Eficiencia Operativa",
    colorClass: "text-slate-700 bg-slate-100"
  }
]

interface KPICardsProps {
  indicators: IndicatorMeta[]
  selectedIndicator: string
  onSelectIndicator: (id: string) => void
  kpiValues: KPIValues
  periodLabel?: string
}

export const KPICards: React.FC<KPICardsProps> = ({
  indicators,
  selectedIndicator,
  onSelectIndicator,
  kpiValues,
  periodLabel = "2025-12"
}) => {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-600 animate-pulse motion-reduce:animate-none" aria-hidden="true" />
          <h2 className="text-xs sm:text-sm font-bold text-slate-800 tracking-tight uppercase">
            5 Indicadores Clave del SFPS (Metodología CAMEL)
          </h2>
          <Badge variant="mint" className="text-[10px] hidden sm:inline-flex shrink-0">
            Corte {periodLabel}
          </Badge>
        </div>
        <span className="text-[11px] text-slate-500 font-medium hidden md:inline">
          Selecciona una tarjeta para proyectar su evolución en la gráfica
        </span>
      </div>

      {/* Grid de 5 indicadores fijos (carrusel horizontal con snap en móvil) */}
      <div
        role="region"
        aria-label="Indicadores clave CAMEL"
        className="-mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto overscroll-x-contain px-4 pb-2 scroll-px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 md:grid-cols-3 lg:grid-cols-5"
      >
        {CORE_5_INDICATORS.map((core) => {
          const currentMeta = indicators.find((i) => i.id === core.id)
          const isSelectedInChart = selectedIndicator === core.id
          const val = kpiValues[core.id]?.value
          const Icon = CAMEL_DIMENSION_ICONS[core.category]
          const isLowerBetter = currentMeta?.polarity === "lower_is_better"

          return (
            <div
              key={core.id}
              className="group relative h-full w-[84%] min-w-[84%] shrink-0 snap-start sm:w-auto sm:min-w-0"
            >
              <Card
                className={cn(
                  "h-full transition-[box-shadow,border-color] duration-200 relative overflow-hidden bg-white shadow-2xs group-hover:shadow-md border",
                  isSelectedInChart
                    ? "border-emerald-600 bg-gradient-to-b from-emerald-50/50 via-white to-white ring-2 ring-emerald-600/20 shadow-sm"
                    : "border-slate-200/90 group-hover:border-emerald-300"
                )}
              >
                {isSelectedInChart && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-600 via-teal-500 to-amber-500" aria-hidden="true" />
                )}

                <CardHeader className="p-3.5 pb-1 space-y-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <span className="min-w-0 text-[11px] font-semibold uppercase tracking-wider text-slate-600 leading-tight">
                      {core.dimension}
                    </span>
                    <div className={cn("p-1.5 rounded-lg shrink-0", core.colorClass)}>
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                  </div>

                  <CardTitle className="text-[13px] font-bold text-slate-900 leading-snug">
                    {core.shortName}
                  </CardTitle>
                </CardHeader>

                <CardContent className="p-3.5 pt-2">
                  <div className="flex items-baseline justify-between gap-2 mb-2">
                    <div className="text-2xl font-bold tracking-tight text-slate-900 font-mono tabular-nums">
                      {val !== null && val !== undefined
                        ? formatIndicatorValue(val, currentMeta?.unit, {
                            decimals: currentMeta?.decimals ?? 2
                          })
                        : "Cargando…"}
                    </div>
                    <Badge
                      variant={isLowerBetter ? "gold" : "mint"}
                      className="text-[10px] font-semibold shrink-0"
                    >
                      {isLowerBetter ? "Menor es mejor" : "Mayor es mejor"}
                    </Badge>
                  </div>

                  <div className="flex flex-col gap-1 pt-2 border-t border-slate-100">
                    <span className="text-[11px] leading-snug text-slate-600">
                      {currentMeta?.name || core.shortName}
                    </span>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-slate-500 font-medium text-[11px] tabular-nums">
                        {periodLabel}
                      </span>
                      {isSelectedInChart && (
                        <Badge variant="mint" className="text-[10px] px-1.5 py-0 h-4 uppercase font-bold shrink-0">
                          En gráfico
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
              <button
                type="button"
                onClick={() => onSelectIndicator(core.id)}
                aria-pressed={isSelectedInChart}
                aria-label={`Ver evolución de ${core.shortName} (${core.dimension})`}
                className="absolute inset-0 rounded-xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}

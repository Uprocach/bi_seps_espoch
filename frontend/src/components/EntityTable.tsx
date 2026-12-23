import React from "react"
import { Search, CheckCircle2, ChevronLeft, ChevronRight, Download, Plus, Check } from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"
import { cn, formatCurrency, formatSegmentShortLabel } from "@/lib/utils"
import { exportEntitiesToCsv } from "@/lib/exportUtils"
import type { EntitySummary } from "@/services/httpClient"

interface EntityTableProps {
  entities: EntitySummary[]
  isLoading?: boolean
  searchQuery: string
  onSearchChange: (q: string) => void
  selectedRucs: string[]
  onToggleEntity: (ruc: string) => void
  currentPage: number
  totalPages: number
  totalItems: number
  onPageChange: (page: number) => void
  canExport?: boolean
}

export const EntityTable: React.FC<EntityTableProps> = ({
  entities,
  isLoading = false,
  searchQuery,
  onSearchChange,
  selectedRucs,
  onToggleEntity,
  currentPage,
  totalPages,
  totalItems,
  onPageChange,
  canExport = false
}) => {
  return (
    <Card className="border-slate-200/80 shadow-sm overflow-hidden print:border-none print:shadow-none">
      <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3">
        <div>
          <CardTitle className="text-sm font-bold text-slate-800">
            Listado de Cooperativas Registradas
          </CardTitle>
          <CardDescription className="text-xs text-slate-500">
            {totalItems} entidades ordenadas por activos. Selecciona hasta 5 para contrastar en el gráfico.
          </CardDescription>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto print:hidden">
          <div className="relative w-full sm:w-64">
            <label htmlFor="entity-search" className="sr-only">
              Buscar por RUC o razón social
            </label>
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" aria-hidden="true" />
            <Input
              id="entity-search"
              type="search"
              placeholder="Buscar por RUC o razón social…"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-9 h-9 text-xs"
            />
          </div>

          {canExport && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => exportEntitiesToCsv(entities)}
              className="h-9 text-xs gap-1.5 whitespace-nowrap text-slate-700"
            >
              <Download className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" /> Directorio CSV
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {/* Vista móvil: tarjetas legibles sin scroll horizontal */}
        <div className="sm:hidden divide-y divide-slate-100" role="list" aria-label="Listado de cooperativas">
          {isLoading ? (
            <p className="px-4 py-10 text-center text-xs text-slate-500">Cargando entidades…</p>
          ) : entities.length === 0 ? (
            <p className="px-4 py-10 text-center text-xs text-slate-500">
              No se encontraron cooperativas que coincidan con la búsqueda.
            </p>
          ) : (
            entities.map((ent, idx) => {
              const isSelected = selectedRucs.includes(ent.ruc)
              const rank = (currentPage - 1) * 15 + idx + 1

              return (
                <article
                  key={ent.ruc}
                  role="listitem"
                  className={cn("p-4 space-y-2.5", isSelected && "bg-emerald-50/60")}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-slate-500 tabular-nums">#{rank}</span>
                    {ent.is_active ? (
                      <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-1.5 py-0.5 text-[11px] font-medium text-emerald-700">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> Activa
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium text-slate-600">
                        Inactiva
                      </span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-slate-900 leading-snug break-words">
                      {ent.razon_social}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-slate-500 tabular-nums">{ent.ruc}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline" className="text-[11px] font-medium border-slate-200">
                      {formatSegmentShortLabel(ent.segment)}
                    </Badge>
                    <span className="text-xs text-slate-600 font-medium">
                      {ent.province?.name || "-"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <div>
                      <span className="block text-[11px] text-slate-500">Activos (USD)</span>
                      <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                        {formatCurrency(ent.total_assets_usd)}
                      </span>
                    </div>
                    <Button
                      size="sm"
                      variant={isSelected ? "default" : "outline"}
                      onClick={() => onToggleEntity(ent.ruc)}
                      aria-pressed={isSelected}
                      className="h-9 text-xs px-3 gap-1.5 shrink-0"
                    >
                      {isSelected ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" /> Comparando
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" /> Comparar
                        </>
                      )}
                    </Button>
                  </div>
                </article>
              )
            })
          )}
        </div>

        {/* Vista escritorio: tabla completa */}
        <div className="hidden sm:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12 text-center">#</TableHead>
                <TableHead>Cooperativa / Entidad</TableHead>
                <TableHead>Segmento</TableHead>
                <TableHead>Provincia</TableHead>
                <TableHead className="text-right">Activos (USD)</TableHead>
                <TableHead className="text-center w-36">Comparador</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-32 text-center text-slate-500 text-xs">
                    Cargando entidades…
                  </TableCell>
                </TableRow>
              ) : entities.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-32 text-center text-slate-500 text-xs">
                    No se encontraron cooperativas que coincidan con la búsqueda.
                  </TableCell>
                </TableRow>
              ) : (
                entities.map((ent, idx) => {
                  const isSelected = selectedRucs.includes(ent.ruc)
                  const rank = (currentPage - 1) * 15 + idx + 1

                  return (
                    <TableRow
                      key={ent.ruc}
                      className={isSelected ? "bg-emerald-50/60 font-medium" : ""}
                    >
                      <TableCell className="text-center font-mono text-xs text-slate-500 tabular-nums">
                        {rank}
                      </TableCell>

                      <TableCell>
                        <div className="flex flex-col">
                          <span
                            className="font-semibold text-slate-900 text-xs line-clamp-2 leading-snug"
                            title={ent.razon_social}
                          >
                            {ent.razon_social}
                          </span>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="font-mono text-[11px] text-slate-500 tabular-nums">{ent.ruc}</span>
                            {ent.is_active ? (
                              <span className="inline-flex items-center gap-0.5 text-[11px] text-emerald-700 bg-emerald-50 px-1 rounded">
                                <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> Activa
                              </span>
                            ) : (
                              <span className="inline-flex items-center text-[11px] text-slate-600 bg-slate-100 px-1 rounded">
                                Inactiva
                              </span>
                            )}
                          </div>
                        </div>
                      </TableCell>

                      <TableCell>
                        <Badge variant="outline" className="text-[11px] font-medium border-slate-200">
                          {formatSegmentShortLabel(ent.segment)}
                        </Badge>
                      </TableCell>

                      <TableCell>
                        <span className="text-xs text-slate-600 font-medium">
                          {ent.province?.name || "-"}
                        </span>
                      </TableCell>

                      <TableCell className="text-right font-mono text-xs font-bold text-slate-900 tabular-nums">
                        {formatCurrency(ent.total_assets_usd)}
                      </TableCell>

                      <TableCell className="text-center print:hidden">
                        <Button
                          size="sm"
                          variant={isSelected ? "default" : "outline"}
                          onClick={() => onToggleEntity(ent.ruc)}
                          aria-pressed={isSelected}
                          className="h-7 text-[11px] px-2.5 gap-1"
                        >
                          {isSelected ? (
                            <>
                              <Check className="h-3 w-3" aria-hidden="true" /> Comparando
                            </>
                          ) : (
                            <>
                              <Plus className="h-3 w-3" aria-hidden="true" /> Comparar
                            </>
                          )}
                        </Button>
                      </TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        </div>

        {/* Paginación */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between gap-2 p-3 px-4 border-t border-slate-100 bg-slate-50/50 text-xs text-slate-600 print:hidden">
            <span className="tabular-nums">
              Página {currentPage} de {totalPages} ({totalItems} entidades)
            </span>
            <div className="flex items-center gap-1.5">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage <= 1}
                className="h-7 w-7 p-0"
                aria-label="Página anterior"
                title="Página anterior"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage >= totalPages}
                className="h-7 w-7 p-0"
                aria-label="Página siguiente"
                title="Página siguiente"
              >
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

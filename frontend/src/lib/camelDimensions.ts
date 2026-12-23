import {
  Droplets,
  Gauge,
  Landmark,
  ShieldAlert,
  TrendingUp,
  type LucideIcon
} from "lucide-react"
import type { IndicatorCategory } from "@/data/extendedCatalog"

/**
 * Mapa canónico de iconos por dimensión CAMEL.
 * Se reutiliza en Sidebar, KPICards, DashboardView y CatalogView para evitar
 * representaciones distintas de una misma dimensión.
 */
export const CAMEL_DIMENSION_ICONS: Record<IndicatorCategory, LucideIcon> = {
  calidad_de_activos: ShieldAlert,
  rentabilidad: TrendingUp,
  capital: Landmark,
  liquidez: Droplets,
  manejo_administrativo: Gauge
}

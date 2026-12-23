# Especificación: Mejoras de Interfaz y Accesibilidad (P1)

**ID del Esfuerzo:** `mejoras-ui`  
**Rama:** `style/mejoras-ui`  
**Estado:** Implementado — pendiente de aprobación para commit/push/PR  
**Fecha:** 2026-12-22  
**Origen:** Auditoría visual con Playwright + `frontend-design` + `web-design-guidelines`

---

## 1. Alcance aprobado (puntos 1–8)

1. **Tipografía real:** configurar `Plus Jakarta Sans` (`font-sans`) y `JetBrains Mono` (`font-mono`) en `frontend/tailwind.config.js`, cargar pesos necesarios de JetBrains Mono y unificar títulos eliminando `font-serif` para usar una sola familia sans intencional.
2. **TopBar móvil:** título corto por vista/dimensión en móvil, sin partirse en 4 líneas; botón de acceso compacto en móvil; `min-w-0`/`leading-snug` en el título.
3. **Directorio COAC móvil:** en `< sm` mostrar tarjetas responsivas con nombre completo, RUC, estado, segmento, provincia, activos y botón comparar; mantener la tabla en escritorio.
4. **KPICards:** eliminar truncado de títulos y pie técnico; reubicar el badge “En gráfico”; usar `formatIndicatorValue` para respetar unidad/decimales.
5. **Título duplicado en dashboards de dimensión:** conservar el título único en `TopBar`; en `DashboardView` dejar solo una franja breve de contexto (descripción + foco normativo + badge).
6. **Iconografía CAMEL consistente:** mapa único en `frontend/src/lib/camelDimensions.ts` reutilizado en Sidebar, KPICards, cabecera de dimensión y filtros del Catálogo.
   - Calidad de Activos: `ShieldAlert`
   - Rentabilidad: `TrendingUp`
   - Capital & Solvencia: `Landmark`
   - Liquidez: `Droplets`
   - Eficiencia & Gestión: `Gauge`
7. **TimeSeriesChart:** traducir la unidad (`Porcentaje`, `USD`, `Ratio`), formatear ticks del eje Y con decimales del indicador vía `formatIndicatorValue`, y ubicar el rango del período debajo del título.
8. **Accesibilidad y consistencia:** KPICards interactivas con `<button>` nativo y `aria-pressed`; labels asociados y `name`/`autoComplete` en LoginModal; labels accesibles en buscadores; `aria-label` en botones icon-only (paginación, sidebar, logout); contraste mínimo `slate-500` en metadatos; `aria-hidden` en iconos decorativos; focos visibles; `prefers-reduced-motion`; reemplazar `transition-all` por transiciones explícitas; `tabular-nums` en columnas numéricas; puntos suspensivos tipográficos `…`.

## 2. Mejoras visuales opcionales aplicadas (iteración posterior)

1. **KPIs compactas en móvil:** las 5 tarjetas pasan a un carrusel horizontal con `scroll-snap` en `< sm` (tarjeta al 84% de ancho para dejar ver la siguiente), manteniendo la grilla responsive desde `sm`. Región etiquetada con `aria-label="Indicadores clave CAMEL"`.
2. **Fórmulas del catálogo más limpias:** se reemplaza la caja oscura por una tarjeta clara (`slate-50`) con la fórmula dentro de un bloque blanco con borde esmeralda y tipografía mono legible, manteniendo el detalle de cuentas B11.
3. **Etiquetas de acceso unificadas:** se elimina la repetición de “Acceso Institucional”; se usa `Iniciar sesión` / `Ingresar` (TopBar), `Iniciar Sesión` (Sidebar y CTA del Dashboard), `Iniciar Sesión` y `Perfil de acceso` en el LoginModal.

## 3. Correcciones del catálogo metodológico SEPS

Trabajo realizado sobre `frontend/src/data/extendedCatalog.ts` (metadatos de visualización del catálogo, sin cambios en backend/ETL):

- **Fórmulas completas:** se detectó que 43 de 63 `formula_display` habían perdido el operador de división `/` durante la extracción del PDF oficial. Se corrigieron las 63 fórmulas: todas incluyen numerador y denominador explícitos con `/` y usan tipografía unicode matemática homogénea (ej. `𝐶𝑎𝑟𝑡𝑒𝑟𝑎 𝐼𝑚𝑝𝑟𝑜𝑑𝑢𝑐𝑡𝑖𝑣𝑎 / 𝐶𝑎𝑟𝑡𝑒𝑟𝑎 𝐵𝑟𝑢𝑡𝑎`).
- **Fichas 2 y 3:** `𝐴𝑐𝑡𝑖𝑣𝑜𝑠 𝐼𝑚𝑝𝑟𝑜𝑑𝑢𝑐𝑡𝑖𝑣𝑜𝑠 𝑁𝑒𝑡𝑜𝑠 / 𝑇𝑜𝑡𝑎𝑙 𝐴𝑐𝑡𝑖𝑣𝑜𝑠` y `𝐴𝑐𝑡𝑖𝑣𝑜𝑠 𝑃𝑟𝑜𝑑𝑢𝑐𝑡𝑖𝑣𝑜𝑠 / 𝑇𝑜𝑡𝑎𝑙 𝐴𝑐𝑡𝑖𝑣𝑜𝑠`.
- **Nombres truncados completados en sentence case:**
  - Ficha 4: `Utilización del Pasivo con Costo en Relación a la Productividad Generada`
  - Ficha 52: `Liquidez: Fondos Disponibles sobre Total de Depósitos a Corto Plazo`
  - Ficha 53: `Cartera Improductiva Descubierta en Relación al Patrimonio y Resultados`
  - Ficha 54: `Cartera Improductiva sobre el Patrimonio`
  - Ficha 55: `FK = (Patrimonio + Resultados – Ingresos Extraordinarios) / Activos Totales`
- **Ficha 55 (FK):** verificada en `Fichas-Metodologicas-de-Indicadores-Financieros_V3.0.pdf` (pág. 237). La fórmula oficial es condicional:
  `(𝑁ú𝑚𝑒𝑟𝑜 𝑑𝑒 𝑚𝑒𝑠 = 𝐷𝑖𝑐𝑖𝑒𝑚𝑏𝑟𝑒; 𝑒𝑛𝑡𝑜𝑛𝑐𝑒𝑠 = ((𝑃𝑎𝑡𝑟𝑖𝑚𝑜𝑛𝑖𝑜 − 𝑂𝑡𝑟𝑜𝑠 𝐼𝑛𝑔𝑟𝑒𝑠𝑜𝑠) / 𝑇𝑜𝑡𝑎𝑙 𝐴𝑐𝑡𝑖𝑣𝑜); 𝑐𝑎𝑠𝑜 𝑐𝑜𝑛𝑡𝑟𝑎𝑟𝑖𝑜 = (((𝑃𝑎𝑡𝑟𝑖𝑚𝑜𝑛𝑖𝑜 + 𝑅𝑒𝑠𝑢𝑙𝑡𝑎𝑑𝑜𝑠) − 𝑂𝑡𝑟𝑜𝑠 𝐼𝑛𝑔𝑟𝑒𝑠𝑜𝑠) / 𝑇𝑜𝑡𝑎𝑙 𝐴𝑐𝑡𝑖𝑣𝑜)) ∗ 100`
- **Ficha 56:** `((1 ∗ 100) + (𝐴𝑐𝑡𝑖𝑣𝑜𝑠 𝐼𝑚𝑝𝑟𝑜𝑑𝑢𝑐𝑡𝑖𝑣𝑜𝑠 𝑁𝑒𝑡𝑜𝑠 / 𝑇𝑜𝑡𝑎𝑙 𝐴𝑐𝑡𝑖𝑣𝑜𝑠))`.
- **Puntos suspensivos:** 6 `short_name` con `...` reemplazados por `…`.

## 4. Revisión `code-review` (punto fijo `main`)

- **Eje Spec:** revisado con subagente; los hallazgos se corrigieron:
  - `aria-hidden="true"` en iconos decorativos de `AdminUsersView`, `AuditLogsView`, `CamelDimensionPanel`, `ChangePasswordModal`, `PipelineSyncCard` y `BenchmarkingView`.
  - `...` → `…` en 6 `short_name` de `extendedCatalog.ts`.
  - Foco visible en buscador y selector de rol de `AdminUsersView`.
  - `TopBar`: `title`/`aria-label` de logout unificado a “Cerrar sesión”.
  - `CatalogView`: borde del bloque de fórmula `emerald-100` → `emerald-200`.
- **Eje Standards:** el subagente falló por límite de uso del proveedor; se revisó inline contra `CODING_STANDARDS.md`: 0 infracciones duras y 1 juicio aceptado (repetición de clases de foco).

## 5. Archivos clave

- **Nuevos:**
  - `.scratch/mejoras-ui.md` (esta especificación)
  - `frontend/src/lib/camelDimensions.ts` (mapa único de iconos CAMEL)
  - `frontend/src/lib/utils.test.ts` (3 tests de helpers)
- **Modificados principales:**
  - `frontend/tailwind.config.js`, `frontend/src/index.css`, `frontend/index.html`, `frontend/src/lib/utils.ts`
  - `frontend/src/data/extendedCatalog.ts`
  - Componentes de layout y vistas: `TopBar`, `Sidebar`, `KPICards`, `TimeSeriesChart`, `EntityTable`, `FiltersBar`, `DashboardView`, `CatalogView`, `EntitiesView`, `AdminUsersView`, `AuditLogsView`, `BenchmarkingView`
  - Componentes de auth, benchmarking y admin: `LoginModal`, `ChangePasswordModal`, `ProtectedRoute`, `CamelDimensionPanel`, `EntityPickerModal`, `RankingPanel`, `TrafficLightBadge`, `PipelineSyncCard`
  - Primitivos UI: `card.tsx`, `input.tsx`, `tabs.tsx`

## 6. Criterios de aceptación

- `npm run frontend:typecheck`, `npm run frontend:test`, `npm run frontend:build` y `npm run guardrails:check` pasan.
- En escritorio (`1440×900`) no hay regresiones visuales ni títulos duplicados; KPIs legibles sin cortes.
- En móvil (`390×844`) el TopBar no parte el título en 4 líneas, el Directorio muestra tarjetas legibles sin depender de scroll horizontal, las KPIs se deslizan con snap y el dashboard no presenta overflow horizontal.
- Los iconos de una misma dimensión CAMEL coinciden en Sidebar, KPIs, franja de dimensión y Catálogo.
- Las fórmulas del catálogo mantienen contraste legible en tema claro sin cajas oscuras, todas incluyen `/` y tipografía unicode consistente.
- La ficha 55 reproduce la fórmula condicional y el nombre oficial del PDF (pág. 237).
- La acción de acceso usa etiquetas consistentes (`Iniciar sesión` / `Cerrar sesión`) sin repetir “Acceso Institucional”.
- No se modifican contratos HTTP/OpenAPI, backend ni ETL; las correcciones de `extendedCatalog.ts` son únicamente metadatos de visualización del catálogo.

## 7. Validación ejecutada

- `npm run frontend:typecheck` ✅
- `npm run frontend:test` ✅ (9/9, incluye 3 tests nuevos de `utils.test.ts`)
- `npm run frontend:build` ✅
- `npm run guardrails:check` ✅
- Verificación Playwright:
  - Móvil `390×844`: carrusel KPI con snap sin overflow horizontal de página.
  - Escritorio `1440×900`: 5 tarjetas KPI en fila.
  - LoginModal: rol `dialog`, título “Iniciar Sesión”, label “Perfil de acceso”, sin “Acceso Institucional” visible.
  - Catálogo: 0 cajas oscuras y 60 fórmulas en bloque claro.
- `git status`: solo cambios de la rama `style/mejoras-ui`; sin temporales ni PNGs.

## 8. Fuera de alcance (iteraciones futuras)

- Rediseño integral de marca o navegación.
- Cambios funcionales en filtros, benchmark o permisos.

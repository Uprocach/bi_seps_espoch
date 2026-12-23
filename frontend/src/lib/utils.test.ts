import test from "node:test"
import assert from "node:assert/strict"
import { formatIndicatorUnit, formatIndicatorValue, formatSegmentShortLabel } from "./utils"

test("formatIndicatorUnit traduce las unidades técnicas a etiquetas legibles", () => {
  assert.equal(formatIndicatorUnit("percent"), "Porcentaje")
  assert.equal(formatIndicatorUnit("usd"), "USD")
  assert.equal(formatIndicatorUnit("ratio"), "Ratio")
  assert.equal(formatIndicatorUnit(null), "N/D")
})

test("formatIndicatorValue respeta decimales y unidad del indicador", () => {
  assert.equal(formatIndicatorValue(9.5009, "percent", { decimals: 2 }), "9.50%")
  assert.equal(formatIndicatorValue(1.2346, "ratio", { decimals: 3 }), "1.235")
  assert.equal(formatIndicatorValue(1500000, "usd"), "$1.50M")
})

test("formatSegmentShortLabel abrevia segmentos y mutualistas", () => {
  assert.equal(formatSegmentShortLabel("SEGMENTO_1"), "Seg 1")
  assert.equal(formatSegmentShortLabel("SEGMENTO_1_MUTUALISTA"), "Seg 1 Mut")
})

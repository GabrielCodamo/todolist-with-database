import { describe, expect, it } from "vitest"
import { isLate } from "./isLate"

describe("isLate", () => {
  // 15h do dia 23/12 no horário de Brasília
  const agora = new Date("2026-12-23T15:00:00-03:00")

  it("não atrasa a tarefa no próprio dia do prazo", () => {
    expect(isLate(new Date("2026-12-23T08:00:00-03:00"), agora)).toBe(false)
  })

  it("atrasa a tarefa no dia seguinte ao prazo", () => {
    expect(isLate(new Date("2026-12-22T23:00:00-03:00"), agora)).toBe(true)
  })

  it("não atrasa uma tarefa com prazo futuro", () => {
    expect(isLate(new Date("2026-12-24T00:00:00-03:00"), agora)).toBe(false)
  })

  it("usa o dia do Brasil mesmo quando em UTC já é o dia seguinte", () => {
    // 22h em Brasília já é 1h do dia 24 em UTC
    const noite = new Date("2026-12-23T22:00:00-03:00")

    expect(isLate(new Date("2026-12-23T08:00:00-03:00"), noite)).toBe(false)
  })
})

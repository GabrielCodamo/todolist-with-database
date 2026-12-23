import { describe, expect, it } from "vitest"
import { normalizeTaskField } from "./normalizeTaskField"

describe("normalizeTaskField", () => {
  it("remove acentos e letras maiúsculas", () => {
    expect(normalizeTaskField("Reunião")).toBe("reuniao")
  })

  it("troca espaços por um único hífen", () => {
    expect(normalizeTaskField("  pagar   conta  ")).toBe("pagar-conta")
  })

  it("remove símbolos", () => {
    expect(normalizeTaskField("Pós-venda: 10h!")).toBe("pos-venda-10h")
  })
})

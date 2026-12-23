import { describe, expect, it } from "vitest"
import { formatTaskField } from "./formatTaskField"

describe("formatTaskField", () => {
  it("converte o formato antigo em texto legível", () => {
    expect(formatTaskField("pagar-conta-de-luz")).toBe("pagar conta de luz")
  })

  it("mantém o texto novo como foi digitado", () => {
    expect(formatTaskField("Pós-venda: reunião")).toBe("Pós-venda: reunião")
  })
})

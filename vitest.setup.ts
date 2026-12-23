// Adiciona verificações como toBeInTheDocument()
import "@testing-library/jest-dom/vitest"
import { cleanup } from "@testing-library/react"
import { afterEach, vi } from "vitest"

// Cada teste começa com a tela vazia e os mocks zerados
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

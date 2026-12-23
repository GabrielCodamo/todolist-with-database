import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { toast } from "react-toastify"
import { describe, expect, it, vi } from "vitest"
import { createTask } from "./_actions/createTask"
import { TaskInput } from "./input"

// Mocks: trocam o que é externo (banco, navegação e avisos) por versões falsas
vi.mock("./_actions/createTask", () => ({ createTask: vi.fn() }))
vi.mock("./_actions/updateTask", () => ({ updateTask: vi.fn() }))
vi.mock("react-toastify", () => ({
  toast: { success: vi.fn(), error: vi.fn(), info: vi.fn() },
}))
vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: vi.fn(), replace: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => "/",
}))

async function preencherESalvar(categoria: string, tarefa: string) {
  const user = userEvent.setup()
  render(<TaskInput chave={undefined} />)

  await user.type(screen.getByPlaceholderText("Categoria..."), categoria)
  await user.type(screen.getByPlaceholderText("Adicionar nova tarefa..."), tarefa)
  await user.click(screen.getByRole("button", { name: "Salvar tarefa" }))
}

describe("TaskInput", () => {
  it("mostra os erros e não salva quando os textos são curtos", async () => {
    await preencherESalvar("abc", "oi")

    expect(await screen.findByText("O nome deve ter pelo menos 5 caracteres")).toBeInTheDocument()
    expect(screen.getByText("Categoria tem que possuir no mínimo 4 caracteres")).toBeInTheDocument()
    expect(createTask).not.toHaveBeenCalled()
  })

  it("salva a tarefa como pendente e limpa o formulário", async () => {
    vi.mocked(createTask).mockResolvedValue({ data: "Tarefa salva com sucesso" })

    await preencherESalvar("Reuniões", "Preparar apresentação")

    await waitFor(() => expect(toast.success).toHaveBeenCalledWith("Tarefa salva com sucesso", expect.anything()))
    expect(createTask).toHaveBeenCalledWith(
      expect.objectContaining({
        category: "Reuniões",
        nameTask: "Preparar apresentação",
        status: "PENDING",
      })
    )
    expect(screen.getByPlaceholderText("Adicionar nova tarefa...")).toHaveValue("")
  })

  it("mostra erro e mantém o texto digitado quando o banco falha", async () => {
    vi.mocked(createTask).mockResolvedValue({ error: "Erro ao enviar dados" })

    await preencherESalvar("Reuniões", "Preparar apresentação")

    await waitFor(() => expect(toast.error).toHaveBeenCalledWith("Erro ao cadastrar", expect.anything()))
    expect(toast.success).not.toHaveBeenCalled()
    expect(screen.getByPlaceholderText("Adicionar nova tarefa...")).toHaveValue("Preparar apresentação")
  })
})

import { render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { toast } from "react-toastify"
import { describe, expect, it, vi } from "vitest"
import { DataProps } from "@/types/tasks"
import { deleteTask } from "../../_actions/deleteTask"
import { TaskData } from "./taskdata"

vi.mock("../../_actions/deleteTask", () => ({ deleteTask: vi.fn() }))
vi.mock("../../_actions/mutationStatus", () => ({ mutationStatus: vi.fn() }))
vi.mock("react-toastify", () => ({ toast: { success: vi.fn(), error: vi.fn() } }))
vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: vi.fn(), replace: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => "/",
}))

const datas = { dueDate: new Date("2026-12-30"), createdAt: new Date("2026-12-23") }

const tarefas: DataProps[] = [
  { id: "1", taskName: "Reunião de equipe", category: "Trabalho", status: "PENDING", ...datas },
  { id: "2", taskName: "Atualizar currículo", category: "Carreira", status: "COMPLETED", ...datas },
  { id: "3", taskName: "pagar-conta-de-luz", category: "casa", status: "LATE", ...datas },
]

function renderizar(filtros: { status?: string; busca?: string } = {}) {
  render(
    <table>
      <TaskData data={tarefas} searchParamsTask={filtros.status} search={filtros.busca} />
    </table>
  )
}

describe("TaskData", () => {
  it("mostra todas as tarefas quando não há filtro", () => {
    renderizar()

    expect(screen.getAllByRole("row")).toHaveLength(3)
    expect(screen.getByText("pagar conta de luz")).toBeInTheDocument()
  })

  it("filtra as tarefas pelo status", () => {
    renderizar({ status: "Concluidas" })

    expect(screen.getAllByRole("row")).toHaveLength(1)
    expect(screen.getByText("Atualizar currículo")).toBeInTheDocument()
  })

  it.each(["reunião", "REUNIAO", "reuniao-de"])("encontra 'Reunião de equipe' buscando por %s", (busca) => {
    renderizar({ busca })

    expect(screen.getAllByRole("row")).toHaveLength(1)
    expect(screen.getByText("Reunião de equipe")).toBeInTheDocument()
  })

  it("avisa quando não consegue excluir", async () => {
    vi.mocked(deleteTask).mockResolvedValue({ error: "falhou" })
    renderizar()

    const linha = screen.getByRole("row", { name: /Reunião de equipe/ })
    await userEvent.click(within(linha).getByRole("button", { name: "Excluir tarefa" }))

    expect(deleteTask).toHaveBeenCalledWith("1")
    await waitFor(() => expect(toast.error).toHaveBeenCalledWith("Erro ao excluir a tarefa", expect.anything()))
    expect(toast.success).not.toHaveBeenCalled()
  })
})

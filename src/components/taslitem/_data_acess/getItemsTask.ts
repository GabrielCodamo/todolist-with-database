"use server"

import { prisma } from "../../../lib/prisma"


export async function getTaskItem() {

    /**
   * Compara a dueDate (prazo) com a data atual.
   * Retorna true só depois que o dia do prazo terminou.
   * Usa o horário do Brasil porque o servidor roda em UTC.
   */
    function isLate(dueDate: Date): boolean {
        // en-CA formata como AAAA-MM-DD, que pode ser comparado como texto
        const day = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" })

        return day.format(dueDate) < day.format(new Date())
    }

    try {
        // Busca todas as tasks com a dueDate do banco
        const tasks = await prisma.task.findMany({
            select: {
                taskName: true,
                category: true,
                dueDate: true,
                id: true,
                status: true,
                createdAt: true
            }
        })


        // CORREÇÃO: Filtra tasks que venceram E que NÃO estão completas
        const lateTasks = tasks.filter((task) =>
            isLate(task.dueDate) && // Filtra as tasks onde dueDate (prazo) já passou
            task.status !== "COMPLETED" &&
            task.status !== "LATE"
        )

        const lateTaskIds = lateTasks.map((task) => task.id)

        if (lateTaskIds.length > 0) {
            // Atualiza no banco de uma vez só
            await prisma.task.updateMany({
                where: { id: { in: lateTaskIds } },
                data: { status: "LATE" }
            })

            // Atualiza o array em memória para o frontend refletir a mudança
            tasks.forEach(task => {
                if (lateTaskIds.includes(task.id)) {
                    task.status = "LATE"
                }
            })
        }

        // Ordem alfabética sem separar maiúsculas e acentos
        tasks.sort((a, b) => a.taskName.localeCompare(b.taskName, "pt-BR"))

        return {
            tasks
        }


    } catch (error) {
        return {
            error: `Não foi possível obter os dados ${error}`
        }
    }
}
"use server"

import { prisma } from "@/lib/prisma"
import { Prisma } from "../../../../generated/prisma/client"

export type task = Prisma.TaskModel["status"]

interface createTaskProps {
    nameTask: string
    status: task
    category: string
    dueDate: Date
}

export async function createTask(data: createTaskProps) {
    if (!data) {
        return {
            error: "erro ausência de Dados"
        }
    }

    try {
        await prisma.task.create({
            data: {
                taskName: data.nameTask.trim(),
                dueDate: data.dueDate,
                category: data.category.trim(),
                status: data.status
            }
        })

        return {
            data: "Tarefa salva com sucesso"
        }
    } catch {
        return {
            error: "Erro ao enviar dados"
        }
    }
}

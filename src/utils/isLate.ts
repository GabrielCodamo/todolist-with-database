/**
 * Compara o prazo com a data atual.
 * Retorna true só depois que o dia do prazo terminou.
 * Usa o horário do Brasil porque o servidor roda em UTC.
 */
export function isLate(dueDate: Date, now: Date = new Date()): boolean {
    // en-CA formata como AAAA-MM-DD, que pode ser comparado como texto
    const day = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" })

    return day.format(dueDate) < day.format(now)
}

// Tarefas antigas foram gravadas como slug ("pagar-conta-de-luz").
// As novas guardam o texto como foi digitado, então só os slugs são convertidos.
export function formatTaskField(value: string): string {
    return /^[a-z0-9-]+$/.test(value) ? value.replace(/-/g, " ") : value
}

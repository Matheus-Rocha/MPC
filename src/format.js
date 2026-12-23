export function formatSeconds(seconds) {
  const digits = { minimumFractionDigits: 2, maximumFractionDigits: 2 }
  return `${seconds.toLocaleString('pt-BR', digits)} s`
}

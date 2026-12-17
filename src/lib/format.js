const DIAS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado']
const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']

export const pad2 = (n) => String(n).padStart(2, '0')

export function dataCurta(iso) {
  const d = new Date(iso)
  return `${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}/${d.getFullYear()}`
}

export function hora(iso) {
  const d = new Date(iso)
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`
}

export const dataHora = (iso) => `${dataCurta(iso)} às ${hora(iso)}`

export function dataExtensa(d = new Date()) {
  return `${DIAS[d.getDay()]}, ${d.getDate()} de ${MESES[d.getMonth()]}`
}

// "P01" -> "Ponto 01"
export const nomePonto = (codigo) => `Ponto ${String(codigo).replace(/^P/i, '')}`

// valor numérico com vírgula decimal, ou traço quando não informado
export function numero(v, casas = 1) {
  if (v === null || v === undefined || v === '') return '—'
  return Number(v).toFixed(casas).replace('.', ',')
}

// valor para <input type="datetime-local">
export function paraInputDataHora(d = new Date()) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}T${pad2(d.getHours())}:${pad2(d.getMinutes())}`
}

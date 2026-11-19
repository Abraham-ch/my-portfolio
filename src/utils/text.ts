// Splits long copy into sentences so it can be shown as a lead + list
// instead of one wall of text. Only splits on ". " followed by a capital,
// so "Node.js" or "Chart.js visualizations" stay intact.
export const sentences = (text: string) =>
  text.split(/(?<=\.)\s+(?=[A-ZÁÉÍÓÚÑ¿])/)

// "Bess Solar: built a ..." -> ['Bess Solar', 'built a ...']
export const leadIn = (text: string): [string, string] | [null, string] => {
  const match = text.match(/^([^:]{2,40}):\s+(.*)$/s)
  return match ? [match[1], match[2]] : [null, text]
}

export const stackList = (stack: string | string[]) =>
  Array.isArray(stack) ? stack : stack.split(' · ')

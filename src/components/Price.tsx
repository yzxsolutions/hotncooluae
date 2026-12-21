/** Shows nothing until a confirmed price exists. Two prices read as on the printed menu: AED 12 / 15. */
export function Price({ value }: { value?: number | number[] }) {
  if (value === undefined) return null
  const amounts = [value].flat().map((amount) => amount.toFixed(2).replace(/\.00$/, ''))
  return <span className="whitespace-nowrap font-semibold tabular-nums">AED {amounts.join(' / ')}</span>
}

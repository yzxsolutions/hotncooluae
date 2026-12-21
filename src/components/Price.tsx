/** Shows nothing until a confirmed price exists. */
export function Price({ value }: { value?: number }) {
  if (value === undefined) return null
  return <span className="whitespace-nowrap font-semibold tabular-nums">AED {value.toFixed(2).replace(/\.00$/, '')}</span>
}

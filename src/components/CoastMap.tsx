import coastline from '../data/coastline.json'
import type { Branch } from '../data/branches'

const { bounds, width, height, path } = coastline
const labels = [
  { name: 'Dubai', lat: 25.2445, lng: 55.335 },
  { name: 'Sharjah', lat: 25.322, lng: 55.395 },
  { name: 'Ajman', lat: 25.3835, lng: 55.487 },
]

function project(lat: number, lng: number) {
  return {
    x: ((lng - bounds.west) / (bounds.east - bounds.west)) * width,
    y: ((bounds.north - lat) / (bounds.north - bounds.south)) * height,
  }
}

interface CoastMapProps {
  branches: Branch[]
  /** Emirate being filtered to, if any */
  emirate: string | null
  /** Branch being pointed at in the list */
  active: string | null
}

/**
 * The real coast from Deira to Ajman with each branch in its true position.
 * It only illustrates the list beside it, which holds the same information as text.
 */
export function CoastMap({ branches, emirate, active }: CoastMapProps) {
  const isLit = (branch: Branch) => (active ? branch.id === active : !emirate || branch.emirate === emirate)
  const drawn = [...branches].sort((a, b) => Number(isLit(a)) - Number(isLit(b)))
  return (
    <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true" className="block h-auto w-full">
      <path d={path} fill="none" stroke="var(--color-steel)" strokeOpacity="0.85" strokeWidth="2.6" strokeLinejoin="round" />
      {labels.map((label) => (
        <text
          key={label.name}
          {...project(label.lat, label.lng)}
          className="display transition-opacity duration-200"
          fontSize="50"
          fill="var(--color-white)"
          opacity={!emirate || emirate === label.name ? 1 : 0.35}
        >
          {label.name}
        </text>
      ))}
      {drawn.map((branch) => {
        const { x, y } = project(branch.position.lat, branch.position.lng)
        const lit = isLit(branch)
        return (
          <g key={branch.id} transform={`translate(${x} ${y})`}>
            <rect
              x="-12" y="-12" width="24" height="24"
              transform={`rotate(45) scale(${active === branch.id ? 1.5 : 1})`}
              fill={lit ? 'var(--color-red)' : 'var(--color-navy)'}
              stroke="var(--color-white)"
              strokeWidth="3"
              className="transition-[fill] duration-200"
            />
          </g>
        )
      })}
    </svg>
  )
}

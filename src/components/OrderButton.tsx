import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react'
import { useContext, type MouseEvent } from 'react'
import { ChooseBranch, CurrentBranch, orderAction } from '../lib/ordering'

const icons = { phone: Phone, whatsapp: MessageCircle, web: ArrowUpRight }

interface OrderButtonProps {
  /** Dish name, added to the WhatsApp message and read out by screen readers */
  dish?: string
  className?: string
  iconOnly?: boolean
}

export function OrderButton({ dish, className = 'btn', iconOnly }: OrderButtonProps) {
  const branch = useContext(CurrentBranch)
  const chooseBranch = useContext(ChooseBranch)
  const action = orderAction(dish, branch)
  const detail = dish ?? (action.kind === 'phone' ? branch?.name : undefined)
  const Icon = icons[action.kind]
  const external = action.kind !== 'phone'
  // Away from a branch's own page, ask which branch to call. Without the script the link rings the main line.
  const ask = action.kind === 'phone' && !branch ? chooseBranch : null
  return (
    <a
      href={action.href}
      className={className}
      aria-label={detail ? `${action.label}: ${detail}` : undefined}
      {...(ask && {
        'aria-haspopup': 'dialog' as const,
        onClick: (event: MouseEvent) => {
          event.preventDefault()
          ask(dish)
        },
      })}
      {...(external && { target: '_blank', rel: 'noopener' })}
    >
      <Icon size={iconOnly ? 20 : 18} strokeWidth={2} aria-hidden />
      {!iconOnly && action.label}
    </a>
  )
}

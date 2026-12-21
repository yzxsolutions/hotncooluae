import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react'
import { orderAction } from '../lib/ordering'

const icons = { phone: Phone, whatsapp: MessageCircle, web: ArrowUpRight }

interface OrderButtonProps {
  /** Dish name, added to the WhatsApp message and read out by screen readers */
  dish?: string
  className?: string
  iconOnly?: boolean
}

export function OrderButton({ dish, className = 'btn', iconOnly }: OrderButtonProps) {
  const action = orderAction(dish)
  const Icon = icons[action.kind]
  const external = action.kind !== 'phone'
  return (
    <a
      href={action.href}
      className={className}
      aria-label={dish ? `${action.label}: ${dish}` : undefined}
      {...(external && { target: '_blank', rel: 'noopener' })}
    >
      <Icon size={iconOnly ? 20 : 18} strokeWidth={2} aria-hidden />
      {!iconOnly && action.label}
    </a>
  )
}

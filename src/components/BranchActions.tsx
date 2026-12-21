import { MapPin, MessageCircle, Phone } from 'lucide-react'
import type { Branch, Place } from '../data/branches'
import { directionsUrl } from '../lib/locations'

export function PhoneNumbers({ place }: { place: Place }) {
  return (
    <ul>
      {place.phones.map((phone) => (
        <li key={phone.tel}>
          <a href={`tel:${phone.tel}`} className="inline-block py-1 font-semibold whitespace-nowrap tabular-nums hover:underline hover:underline-offset-4">
            {phone.display}
          </a>
        </li>
      ))}
    </ul>
  )
}

export function BranchActions({ branch }: { branch: Branch }) {
  return (
    <div className="flex flex-wrap gap-2.5">
      <a href={`tel:${branch.phones[0].tel}`} aria-label={`Call Now: ${branch.name}`} className="btn">
        <Phone size={18} aria-hidden /> Call Now
      </a>
      <a href={directionsUrl(branch)} aria-label={`Get Directions: ${branch.name}`} target="_blank" rel="noopener" className="btn btn-line">
        <MapPin size={18} aria-hidden /> Get Directions
      </a>
      {branch.whatsapp && (
        <a href={`https://wa.me/${branch.whatsapp}`} aria-label={`WhatsApp: ${branch.name}`} target="_blank" rel="noopener" className="btn btn-line">
          <MessageCircle size={18} aria-hidden /> WhatsApp
        </a>
      )}
    </div>
  )
}

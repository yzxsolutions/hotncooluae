/**
 * Gallery photos, in display order. `shape` sets how much room a photo takes.
 * Interior, dining-area and team photos are deliberately missing: only real
 * photographs of the restaurant belong here. Add them as 'Restaurant' when available.
 */
import type { PhotoName } from './photos'

export type GalleryGroup = 'Food' | 'Grill' | 'Drinks' | 'Restaurant'

export interface GalleryItem {
  photo: PhotoName
  caption: string
  group: GalleryGroup
  shape: 'wide' | 'tall' | 'square'
  onHome?: boolean
}

export const gallery: GalleryItem[] = [
  { photo: 'grill-smoke', caption: 'Marinated chicken over charcoal', group: 'Grill', shape: 'wide', onHome: true },
  { photo: 'wraps', caption: 'Grilled chicken wraps', group: 'Food', shape: 'square', onHome: true },
  { photo: 'combo-burger-wings', caption: 'Burger, chicken and fries', group: 'Food', shape: 'wide', onHome: true },
  { photo: 'juices-row', caption: 'Fresh fruit juices', group: 'Drinks', shape: 'square', onHome: true },
  { photo: 'grill-hands', caption: 'Turning chicken on the grill', group: 'Grill', shape: 'tall' },
  { photo: 'crepe', caption: 'Strawberry and chocolate crepe', group: 'Food', shape: 'wide' },
  { photo: 'chai', caption: 'Milky tea in a glass', group: 'Drinks', shape: 'tall' },
  { photo: 'shawarma', caption: 'Chicken shawarma', group: 'Food', shape: 'wide' },
  { photo: 'club-sandwich', caption: 'Club sandwich with fries', group: 'Food', shape: 'tall', onHome: true },
  { photo: 'milkshake', caption: 'Chocolate milkshake', group: 'Drinks', shape: 'tall' },
  { photo: 'kitchen-flame', caption: 'Flames from the grill', group: 'Grill', shape: 'tall' },
  { photo: 'burger-crispy', caption: 'Crispy chicken burger', group: 'Food', shape: 'wide' },
  { photo: 'fried-chicken', caption: 'Crispy fried chicken', group: 'Food', shape: 'tall' },
  { photo: 'pizza', caption: 'Pizza, straight from the oven', group: 'Food', shape: 'wide' },
  { photo: 'biriyani-platter', caption: 'Biriyani on a banana leaf', group: 'Food', shape: 'tall' },
]

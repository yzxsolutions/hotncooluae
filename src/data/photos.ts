/**
 * Alt text and credits for every photo in assets/photos.
 * Photos marked `temporary` are licensed stand-ins; replace them with Hot N Cool's
 * own photography (see "Replacing photos" in README.md).
 */
import manifest from './image-manifest.json'

export type PhotoName = keyof typeof manifest

interface Credit { author?: string; source: string; url: string; licence: string }
export interface Photo { alt: string; temporary: boolean; credit: Credit }

const pexels = (slug: string): Credit => ({
  source: 'Pexels',
  url: `https://www.pexels.com/photo/${slug}/`,
  licence: 'Pexels License',
})

export const photos: Record<PhotoName, Photo> = {
  'biriyani-claypot': { alt: 'Kerala chicken biriyani steaming in a clay pot, with pickle, raita and spices around it', temporary: true, credit: pexels('traditional-kerala-chicken-biryani-in-clay-pot-34159106') },
  'biriyani-claypot-tall': { alt: 'Clay pot of Kerala chicken biriyani on a woven mat', temporary: true, credit: pexels('traditional-kerala-chicken-biryani-in-clay-pot-34159109') },
  'biriyani-kerala': { alt: 'Kerala biriyani topped with fried onions and coriander, with raita and gravy on the side', temporary: true, credit: { author: 'Leeza George Thachil', source: 'Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:South_Indian_Biriyani_-_Kerala_-_IMG_2392.jpg', licence: 'CC BY-SA 4.0 (cropped and resized)' } },
  'biriyani-leaf': { alt: 'Chicken biriyani served on a banana leaf with boiled egg, gravy and beetroot raita', temporary: true, credit: pexels('close-up-photo-of-delicious-biryani-12392831') },
  'biriyani-platter': { alt: 'Biriyani on a banana leaf with raita, egg, onion and fried chicken', temporary: true, credit: pexels('close-up-photo-of-cooked-food-10219670') },
  'burger-crispy': { alt: 'Double crispy chicken burger with pickles, slaw and sauce', temporary: true, credit: pexels('close-up-of-chicken-hamburger-6896379') },
  'burger-zinger': { alt: 'Crispy chicken burger in a sesame bun with lettuce', temporary: true, credit: pexels('a-chicken-burger-in-close-up-photography-7963144') },
  'combo-burger-wings': { alt: 'Burger, fried chicken and crinkle-cut fries on a slate board', temporary: true, credit: pexels('chicken-burger-with-chicken-wings-and-french-fries-11975890') },
  shawarma: { alt: 'Three chicken shawarma rolls wrapped in foil', temporary: true, credit: pexels('delicious-chicken-shawarma-wraps-close-up-40262789') },
  wraps: { alt: 'Stack of grilled chicken wraps with lettuce, cut in half', temporary: true, credit: pexels('close-up-shot-of-shawarma-6416559') },
  'grilled-chicken': { alt: 'Chicken legs grilling over charcoal in the smoke', temporary: true, credit: pexels('grilled-chicken-on-black-charcoal-grill-9646859') },
  'grill-smoke': { alt: 'Marinated chicken in wire racks over a long charcoal grill', temporary: true, credit: pexels('grilling-of-meat-on-a-griller-9903379') },
  'grill-hands': { alt: 'Hands turning marinated chicken on a grill rack', temporary: true, credit: pexels('grilled-chicken-hand-preparing-barbecue-feast-29043469') },
  'kitchen-flame': { alt: 'Flames rising from a grill in a working kitchen', temporary: true, credit: pexels('intense-grilling-with-flames-in-professional-kitchen-36101017') },
  'fried-chicken': { alt: 'Pile of crispy fried chicken on a black plate with dip', temporary: true, credit: pexels('close-up-of-crispy-fried-chicken-on-plate-33254639') },
  'fried-chicken-red': { alt: 'Crispy fried chicken on a wooden board with a bowl of dip', temporary: true, credit: pexels('delicious-crispy-fried-chicken-platter-33101874') },
  'club-sandwich': { alt: 'Stacked chicken club sandwich with fries', temporary: true, credit: pexels('sandwich-and-french-fries-served-in-a-restaurant-19674144') },
  'juices-row': { alt: 'Glasses of orange, mango and red fruit juice in a row', temporary: true, credit: pexels('drinking-glasses-with-fruit-juice-10153721') },
  'juices-plate': { alt: 'Five glasses of fresh fruit juice in green, orange, yellow and red', temporary: true, credit: pexels('vibrant-assortment-of-fresh-fruit-juices-31823004') },
  milkshake: { alt: 'Tall chocolate milkshake with a strawberry on the rim', temporary: true, credit: pexels('chocolate-milkshake-3727250') },
  chai: { alt: 'Glass of milky tea on a dark wooden table', temporary: true, credit: pexels('authentic-indian-masala-chai-glass-close-up-37186989') },
  dessert: { alt: 'Warm chocolate cake with two scoops of vanilla ice cream', temporary: true, credit: pexels('dessert-on-a-plate-4662035') },
  brownie: { alt: 'Chocolate brownie with vanilla ice cream and chocolate sauce', temporary: true, credit: pexels('delicious-fudge-brownie-with-ice-cream-dessert-33674421') },
}

export { manifest }

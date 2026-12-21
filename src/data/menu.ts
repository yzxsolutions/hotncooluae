/**
 * The menu.
 *
 * DRAFT: the categories come from the project brief and the dishes are typical
 * examples. Check every line against the menu in the restaurant, then set
 * `menuVerified: true` in src/config/site.ts.
 *
 * Prices are optional. Add `price: 12` (AED) to an item and it appears.
 */
import type { PhotoName } from './photos'

/** The two halves of the name. Decides where a category sits and its colour. */
export type Side = 'hot' | 'cool'

export interface MenuItem {
  id: string
  name: string
  description: string
  price?: number
  /** 'sold-out' keeps the dish listed but removes its order button */
  availability?: 'available' | 'sold-out' | 'sundays'
  /** Shown under Customer Favourites on the Home page (needs a photo) */
  featured?: boolean
  photo?: PhotoName
}

export interface MenuCategory {
  id: string
  name: string
  side: Side
  photo: PhotoName
  focus?: string
  items: MenuItem[]
}

export const menu: MenuCategory[] = [
  {
    id: 'biriyani', name: 'Biriyani', side: 'hot', photo: 'biriyani-claypot-tall', focus: '50% 78%',
    items: [
      { id: 'chicken-dum-biriyani', name: 'Chicken Dum Biriyani', description: 'Kerala-style, layered with spiced chicken, fried onions and fragrant rice, then sealed and slow-cooked.', featured: true, photo: 'biriyani-leaf' },
      { id: 'beef-dum-biriyani', name: 'Beef Dum Biriyani', description: 'Tender beef in a deep masala, cooked on dum under short-grain rice.', featured: true, photo: 'biriyani-kerala' },
    ],
  },
  {
    id: 'shawarma', name: 'Shawarma', side: 'hot', photo: 'shawarma',
    items: [
      { id: 'chicken-shawarma', name: 'Chicken Shawarma', description: 'Shaved chicken, garlic sauce and pickles, rolled tight in warm bread.', featured: true, photo: 'shawarma' },
      { id: 'shawarma-plate', name: 'Shawarma Plate', description: 'Chicken shawarma served open with fries, pickles, garlic sauce and bread.' },
    ],
  },
  {
    id: 'burgers', name: 'Burgers', side: 'hot', photo: 'burger-zinger',
    items: [
      { id: 'zinger-burger', name: 'Zinger Burger', description: 'Spiced, crisp-fried chicken fillet with lettuce and mayonnaise in a soft bun.', featured: true, photo: 'burger-zinger' },
      { id: 'chicken-burger', name: 'Chicken Burger', description: 'Chicken patty, fresh salad and sauce.' },
      { id: 'beef-burger', name: 'Beef Burger', description: 'Beef patty with cheese, onion and pickles.' },
    ],
  },
  {
    id: 'grilled-chicken', name: 'Grilled Chicken', side: 'hot', photo: 'grilled-chicken',
    items: [
      { id: 'grilled-chicken-half', name: 'Grilled Chicken, half', description: 'Marinated and grilled, with garlic sauce, salad and bread.', featured: true, photo: 'grilled-chicken' },
      { id: 'grilled-chicken-full', name: 'Grilled Chicken, full', description: 'The whole bird, for the table.' },
    ],
  },
  {
    id: 'fried-chicken', name: 'Fried Chicken', side: 'hot', photo: 'fried-chicken',
    items: [
      { id: 'fried-chicken-pieces', name: 'Crispy Fried Chicken', description: 'Bone-in pieces in a seasoned, craggy crust, with fries and dip.' },
      { id: 'chicken-strips', name: 'Chicken Strips', description: 'Boneless and crunchy, made for dipping.' },
    ],
  },
  {
    id: 'sandwiches', name: 'Sandwiches', side: 'hot', photo: 'club-sandwich',
    items: [
      { id: 'club-sandwich', name: 'Club Sandwich', description: 'Toasted bread stacked with chicken, egg, cheese and salad, with fries.', featured: true, photo: 'club-sandwich' },
      { id: 'chicken-sandwich', name: 'Chicken Sandwich', description: 'Chicken, lettuce and mayonnaise in toasted bread.' },
      { id: 'egg-cheese-sandwich', name: 'Egg & Cheese Sandwich', description: 'A simple one, good at any hour.' },
    ],
  },
  {
    id: 'wraps-rolls', name: 'Wraps & Rolls', side: 'hot', photo: 'wraps',
    items: [
      { id: 'grilled-chicken-wrap', name: 'Grilled Chicken Wrap', description: 'Grilled chicken, lettuce and sauce in a soft tortilla.' },
      { id: 'zinger-roll', name: 'Zinger Roll', description: 'Crispy chicken and salad, rolled to go.' },
    ],
  },
  {
    id: 'hot-beverages', name: 'Hot Beverages', side: 'hot', photo: 'chai',
    items: [
      { id: 'karak-tea', name: 'Karak Tea', description: 'Strong black tea simmered with milk and cardamom.' },
      { id: 'coffee', name: 'Coffee', description: 'With milk or without.' },
    ],
  },
  {
    id: 'fresh-juices', name: 'Fresh Juices', side: 'cool', photo: 'juices-row', focus: '50% 70%',
    items: [
      { id: 'fresh-fruit-juices', name: 'Fresh Fruit Juices', description: 'Orange, mango, watermelon and more, depending on the season.', featured: true, photo: 'juices-row' },
      { id: 'lemon-mint', name: 'Lemon Mint', description: 'Sharp, cold and very green.' },
      { id: 'fruit-cocktail', name: 'Fruit Cocktail', description: 'Layers of blended fruit in one tall glass.' },
    ],
  },
  {
    id: 'milkshakes', name: 'Milkshakes', side: 'cool', photo: 'milkshake',
    items: [
      { id: 'chocolate-shake', name: 'Chocolate Shake', description: 'Thick, cold and properly chocolatey.' },
      { id: 'strawberry-shake', name: 'Strawberry Shake', description: 'Strawberries blended with milk and ice cream.' },
      { id: 'mango-shake', name: 'Mango Shake', description: 'Ripe mango, milk and nothing complicated.' },
    ],
  },
  {
    id: 'desserts', name: 'Desserts', side: 'cool', photo: 'dessert',
    items: [
      { id: 'chocolate-cake-ice-cream', name: 'Chocolate Cake & Ice Cream', description: 'Warm cake, cold vanilla. Hot and cool on one plate.' },
      { id: 'brownie', name: 'Brownie', description: 'Dense chocolate brownie with sauce.' },
    ],
  },
]

export const favourites = menu
  .flatMap((category) => category.items)
  .filter((item): item is MenuItem & { photo: PhotoName } => Boolean(item.featured && item.photo))

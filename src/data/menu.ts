/**
 * The menu: a selection of 66 dishes from the printed Hot N Cool menu,
 * which has 491. Names and prices match the printed menu of December 2026.
 *
 * To add another dish from it, copy a line and change it. A new `id` is needed,
 * and a price in AED: one number, or a list where the menu shows several.
 */
import type { PhotoName } from './photos'

/** The two halves of the name. Decides where a category sits and its colour. */
export type Side = 'hot' | 'cool'

export interface MenuItem {
  id: string
  name: string
  /** Only what the printed menu says or shows */
  description?: string
  /** AED, e.g. 15, or [12, 15] for two sizes or options in the order printed */
  price?: number | number[]
  /** 'sold-out' keeps the dish listed but removes its order button */
  availability?: 'available' | 'sold-out' | 'sundays'
  /** Shown under Customer Favourites on the Home page (needs a photo) */
  featured?: boolean
  photo?: PhotoName
}

/** Also the anchor on the menu page, e.g. /menu/#hot-beverages. Never change one: links to it would stop working. */
export type CategoryId =
  | 'burgers' | 'sandwiches' | 'grilled-chicken' | 'shawarma' | 'fried-chicken' | 'pizza'
  | 'biriyani' | 'hot-beverages' | 'fresh-juices' | 'milkshakes' | 'desserts'

/** The words for each category's own page are in src/data/categories.ts. */
export interface MenuCategory {
  id: CategoryId
  name: string
  /** Other words and spellings the menu search should find */
  alsoKnownAs?: string
  side: Side
  photo: PhotoName
  focus?: string
  items: MenuItem[]
}

export const menu: MenuCategory[] = [
  {
    id: 'burgers', name: 'Burgers', side: 'hot', photo: 'burger-zinger',
    items: [
      { id: 'zinger-burger', name: 'Zinger Burger', description: 'Crispy chicken, lettuce and cheese, with fries.', price: 15, featured: true, photo: 'burger-zinger' },
      { id: 'mega-zinger-burger', name: 'Mega Zinger Burger', description: 'Two crispy chicken fillets, with fries.', price: 20 },
      { id: 'chicken-or-beef-burger-special', name: 'Chicken or Beef Burger Special', description: 'With cheese and fries.', price: 10 },
      { id: 'mushroom-swiss', name: 'Mushroom Swiss', description: 'Chicken or beef, with fries.', price: [26, 28] },
      { id: 'classic-burger', name: 'Classic Burger', description: 'With fries.', price: 28 },
      { id: 'angus-burger', name: 'Angus Burger', price: 30 },
    ],
  },
  {
    id: 'sandwiches', name: 'Sandwiches & Wraps', side: 'hot', photo: 'club-sandwich',
    items: [
      { id: 'club-with-chips', name: 'Club With Chips', price: 15, featured: true, photo: 'club-sandwich' },
      { id: 'zinger-club', name: 'Zinger Club', price: 18 },
      { id: 'hot-n-cool-club', name: 'Hot N Cool Club', description: 'Club sandwiches and mini burgers on one plate.', price: 28 },
      { id: 'family-club', name: 'Family Club', description: 'A sharing board of sandwiches and wraps, with fries.', price: 60 },
      { id: 'grill-chicken-wrap', name: 'Grill Chicken Wrap', description: 'With fries.', price: 16 },
      { id: 'twister-wrap', name: 'Twister Wrap', description: 'Crispy chicken and cheese, with fries.', price: 17 },
      { id: 'exotica-wrap', name: 'Exotica Wrap', description: 'With fries and dips.', price: 20 },
    ],
  },
  {
    id: 'grilled-chicken', name: 'Charcoal Grill', alsoKnownAs: 'grilled bbq barbecue', side: 'hot', photo: 'grilled-chicken',
    items: [
      { id: 'grill-chicken', name: 'Grill Chicken', description: 'Normal or spicy, with khubz, salad and fries.', price: [28, 46], featured: true, photo: 'grilled-chicken' },
      { id: 'green-chilli-chicken', name: 'Green Chilli Chicken', price: [29, 48] },
      { id: 'peri-peri-chicken', name: 'Peri Peri Chicken', price: [28, 48] },
      { id: 'sheesh-tawook', name: 'Sheesh Tawook', price: 29 },
      { id: 'lamb-chops', name: 'Lamb Chops', price: 44 },
      { id: 'supreme-mix-grill', name: 'Supreme Mix Grill', price: 69 },
      { id: 'party-mix-grill', name: 'Party Mix Grill', description: 'A full tray, made for sharing.', price: 149 },
    ],
  },
  {
    id: 'shawarma', name: 'Shawarma & Paratha', alsoKnownAs: 'shawerma shwarma porotta', side: 'hot', photo: 'shawarma',
    items: [
      { id: 'shawarma-roll', name: 'Shawarma Roll', description: 'Served with pickles.', price: 7, featured: true, photo: 'shawarma' },
      { id: 'chicken-paratha', name: 'Chicken Paratha', price: 5 },
      { id: 'falafel-paratha', name: 'Falafel Paratha', price: 6 },
      { id: 'kabab-paratha', name: 'Kabab Paratha', description: 'Chicken or meat, with fries.', price: 13 },
      { id: 'zinger-paratha-special', name: 'Zinger Paratha Special', description: 'Crispy chicken, with fries.', price: 14 },
      { id: 'tikka-paratha', name: 'Tikka Paratha', description: 'With fries.', price: 15 },
    ],
  },
  {
    id: 'fried-chicken', name: 'Broasted Chicken', alsoKnownAs: 'fried broast', side: 'hot', photo: 'fried-chicken',
    items: [
      { id: 'snack-meal', name: 'Snack Meal', description: '2 pieces of chicken, fries, ketchup, mayo and a bun.', price: 15 },
      { id: 'dinner-meal', name: 'Dinner Meal', description: '3 pieces of chicken, fries, ketchup, mayo and a bun.', price: 18 },
      { id: 'jumbo-meal', name: 'Jumbo Meal', description: '5 pieces of chicken, fries, ketchup, mayo and 2 buns.', price: 29 },
      { id: 'family-meal', name: 'Family Meal', description: '8 pieces of chicken, fries, coleslaw, 4 buns, sauces and a 1 litre Pepsi.', price: 52 },
      { id: '5-piece-strips', name: '5 Piece Strips', description: 'Chicken strips, fries, ketchup, mayo and 2 buns.', price: 22 },
    ],
  },
  {
    id: 'pizza', name: 'Pizza', side: 'hot', photo: 'pizza', focus: '85% 50%',
    items: [
      { id: 'margherita-pizza', name: 'Margherita Pizza', price: [22, 30] },
      { id: 'veg-pizza', name: 'Veg Pizza', price: [28, 36] },
      { id: 'pepperoni-pizza', name: 'Pepperoni Pizza', price: [28, 36] },
      { id: 'shawarma-pizza', name: 'Shawarma Pizza', price: [30, 38] },
      { id: 'super-chicken-pizza', name: 'Super Chicken Pizza', price: [32, 40] },
      { id: 'hnc-special-pizza', name: 'HNC Special Pizza', price: [32, 40] },
    ],
  },
  {
    id: 'biriyani', name: 'Biriyani', alsoKnownAs: 'biryani biriani briyani', side: 'hot', photo: 'biriyani-claypot-tall', focus: '50% 78%',
    items: [
      { id: 'chicken-biriyani', name: 'Chicken Biriyani', price: 16, photo: 'biriyani-leaf' },
      { id: 'mutton-biriyani', name: 'Mutton Biriyani', price: 22 },
      { id: 'bbq-chicken-biriyani', name: 'BBQ Chicken Biriyani', description: 'With charcoal-grilled chicken.', price: 17 },
      { id: 'tandoori-biriyani', name: 'Tandoori Biriyani', price: 22 },
      { id: 'prawns-biriyani', name: 'Prawns Biriyani', price: 22 },
      { id: 'veg-biriyani', name: 'Veg Biriyani', price: 13 },
    ],
  },
  {
    id: 'hot-beverages', name: 'Tea & Coffee', alsoKnownAs: 'chai saffron', side: 'hot', photo: 'chai',
    items: [
      { id: 'karak-tea', name: 'Karak Tea', price: [1.5, 3] },
      { id: 'fresh-milk-tea', name: 'Fresh Milk Tea', price: [3, 5] },
      { id: 'zafran-tea', name: 'Zafran Tea', description: 'Saffron tea.', price: 5 },
      { id: 'cappuccino', name: 'Cappuccino', price: [7, 10] },
      { id: 'spanish-latte', name: 'Spanish Latte', price: 12 },
    ],
  },
  {
    id: 'fresh-juices', name: 'Fresh Juices', side: 'cool', photo: 'juices-row', focus: '50% 70%',
    items: [
      { id: 'mango-juice', name: 'Mango Juice', price: [10, 13], featured: true, photo: 'juices-row' },
      { id: 'orange-juice', name: 'Orange Juice', price: [10, 13] },
      { id: 'avocado-juice', name: 'Avocado Juice', price: [12, 15] },
      { id: 'watermelon-juice', name: 'Watermelon Juice', price: [10, 13] },
      { id: 'pomegranate-juice', name: 'Pomegranate Juice', price: [14, 16] },
      { id: 'lemon-mint', name: 'Lemon Mint', price: [7, 10] },
    ],
  },
  {
    id: 'milkshakes', name: 'Shakes', alsoKnownAs: 'milkshakes', side: 'cool', photo: 'milkshake',
    items: [
      { id: 'chocolate-shake', name: 'Chocolate Shake', price: [13, 16] },
      { id: 'abbadi', name: 'Abbadi', price: [12, 15] },
      { id: 'thalassery-cocktail', name: 'Thalassery Cocktail', price: [12, 15] },
      { id: 'tender-coconut-shake', name: 'Tender Coconut Shake', price: [13, 16] },
      { id: 'lotus-crunchy', name: 'Lotus Crunchy', price: [13, 16] },
      { id: 'oreo-dark', name: 'Oreo Dark', price: [13, 16] },
    ],
  },
  {
    id: 'desserts', name: 'Desserts', side: 'cool', photo: 'crepe', focus: '50% 55%',
    items: [
      { id: 'royal-taste-falooda', name: 'Royal Taste Falooda', price: 20 },
      { id: 'mango-falooda', name: 'Mango Falooda', price: [15, 18] },
      { id: 'fruit-salad-with-ice-cream', name: 'Fruit Salad with Ice Cream', price: 15 },
      { id: 'banana-strawberry-crepes', name: 'Banana Strawberry Crepes', price: 22 },
      { id: 'banana-honey-pancake', name: 'Banana Honey Pancake', price: 18 },
      { id: 'honey-cake', name: 'Honey Cake', price: 12 },
    ],
  },
]

export const favourites = menu
  .flatMap((category) => category.items)
  .filter((item): item is MenuItem & { photo: PhotoName } => Boolean(item.featured && item.photo))

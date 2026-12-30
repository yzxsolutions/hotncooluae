/**
 * The page each menu category has of its own, such as /menu/burgers/.
 * Only words live here. Dishes and prices always come from src/data/menu.ts.
 *
 * Write only what the printed menu supports, and leave prices out of the text
 * so that it stays true when they change.
 */
import type { CategoryId } from './menu'
import type { PhotoName } from './photos'

export interface CategoryPage {
  /** Page address: /menu/<slug>/. Never change it once published. */
  slug: string
  heading: string
  /** Browser tab and search result title, up to 65 characters */
  title: string
  /** Search result text, 60 to 170 characters */
  description: string
  intro: string
  /** Short answers to what people ask about these dishes */
  notes: { title: string; text: string }[]
  /** A second photo, beside the notes */
  photo?: PhotoName
  related: [CategoryId, CategoryId, CategoryId]
}

export const categoryPages: Record<CategoryId, CategoryPage> = {
  burgers: {
    slug: 'burgers',
    heading: 'Burgers',
    title: 'Zinger, Chicken & Angus Burgers | Hot N Cool UAE',
    description: 'Zinger Burger, Mega Zinger, Mushroom Swiss and Angus: the Hot N Cool burger menu with prices in AED. Order from branches in Dubai, Sharjah and Ajman.',
    intro: 'Crispy chicken with lettuce and cheese in the Zinger Burger, or two fillets in the Mega Zinger. If you would rather have beef, there is the Burger Special, the Mushroom Swiss and the Angus.',
    notes: [
      { title: 'Chicken or beef?', text: 'The Burger Special and the Mushroom Swiss come with either, so say which you want when you order. The Zinger and the Mega Zinger are always crispy chicken.' },
      { title: 'Do they come with fries?', text: 'The Zinger, Mega Zinger, Burger Special, Mushroom Swiss and Classic all do. For the Angus Burger, ask your branch.' },
    ],
    photo: 'burger-crispy',
    related: ['sandwiches', 'fried-chicken', 'milkshakes'],
  },
  sandwiches: {
    slug: 'sandwiches',
    heading: 'Club sandwiches & wraps',
    title: 'Club Sandwiches & Chicken Wraps | Hot N Cool UAE',
    description: 'Club sandwich with chips, Zinger Club, Family Club and grilled chicken wraps. See the Hot N Cool sandwich menu with prices in AED and call your branch.',
    intro: 'A club sandwich with chips for one, a Family Club for the whole table, and wraps filled with grilled or crispy chicken.',
    notes: [
      { title: 'Feeding more than one?', text: 'The Family Club is a sharing board of sandwiches and wraps, with fries. The Hot N Cool Club puts club sandwiches and mini burgers on one plate.' },
      { title: 'Which wrap?', text: 'The Grill Chicken Wrap is the grilled one. The Twister has crispy chicken and cheese. The Exotica comes with fries and dips.' },
    ],
    photo: 'wraps',
    related: ['burgers', 'shawarma', 'fresh-juices'],
  },
  'grilled-chicken': {
    slug: 'charcoal-grill',
    heading: 'Charcoal grill',
    title: 'Charcoal Grilled Chicken & Mixed Grill | Hot N Cool UAE',
    description: 'Charcoal-grilled chicken, peri peri, sheesh tawook, lamb chops and mixed grill trays at Hot N Cool. Prices in AED, with branches in Dubai, Sharjah and Ajman.',
    intro: 'Chicken over real charcoal: normal, spicy, green chilli or peri peri. There is sheesh tawook, lamb chops and mixed grill too.',
    notes: [
      { title: 'How spicy is it?', text: 'You choose. Grill Chicken comes normal or spicy, with khubz, salad and fries. For more heat, look at the Green Chilli and the Peri Peri.' },
      { title: 'Eating with a group?', text: 'The Party Mix Grill is a full tray, made for sharing. Call before you set out, so that it can be on the grill while you travel.' },
    ],
    photo: 'grill-hands',
    related: ['shawarma', 'biriyani', 'fresh-juices'],
  },
  shawarma: {
    slug: 'shawarma',
    heading: 'Shawarma & paratha',
    title: 'Shawarma & Filled Paratha | Hot N Cool UAE',
    description: 'Shawarma rolls and parathas filled with chicken, falafel, kabab or tikka. See prices in AED and order takeaway from Hot N Cool in Dubai, Sharjah or Ajman.',
    intro: 'A shawarma roll with pickles, or a paratha filled with chicken, falafel, kabab or tikka. All of it easy to eat on the move.',
    notes: [
      { title: 'Want fries with that?', text: 'The Kabab, Tikka and Zinger Special parathas come with them.' },
      { title: 'Not eating meat?', text: 'Have the Falafel Paratha. Tell the branch when you order if you avoid meat altogether, so that the kitchen can advise you.' },
      { title: 'More shawarma', text: 'It also goes on a pizza. Look for the Shawarma Pizza on the pizza menu.' },
    ],
    related: ['grilled-chicken', 'pizza', 'hot-beverages'],
  },
  'fried-chicken': {
    slug: 'broasted-chicken',
    heading: 'Broasted chicken',
    title: 'Broasted Chicken Meals | Hot N Cool UAE',
    description: 'Crispy broasted chicken in 2, 3, 5 and 8 piece meals with fries, buns and sauces, plus chicken strips. See Hot N Cool prices in AED and call to order.',
    intro: 'Crispy chicken by the piece, from a two-piece Snack Meal to an eight-piece Family Meal. Fries come with all of them.',
    notes: [
      { title: 'Which meal?', text: 'For one person, the Snack Meal has 2 pieces and the Dinner Meal has 3, each with a bun. The Jumbo Meal has 5 pieces and 2 buns.' },
      { title: 'What is in the Family Meal?', text: 'Eight pieces of chicken, fries, coleslaw, 4 buns, sauces and a 1 litre Pepsi.' },
    ],
    photo: 'fried-chicken-red',
    related: ['burgers', 'grilled-chicken', 'milkshakes'],
  },
  pizza: {
    slug: 'pizza',
    heading: 'Pizza',
    title: 'Pizza Menu & Prices | Hot N Cool UAE',
    description: 'Margherita, pepperoni, chicken and shawarma pizza at Hot N Cool. See the pizza menu with prices in AED and order from Dubai, Sharjah or Ajman.',
    intro: 'Margherita, Veg and Pepperoni for the classics. For something of our own, try the Shawarma Pizza or the HNC Special.',
    notes: [
      { title: 'Without meat', text: 'Choose the Margherita or the Veg Pizza.' },
      { title: 'Why two prices?', text: 'Every pizza is listed with two. Your branch will tell you what each one gets you, and what is on the HNC Special.' },
      { title: 'To drink', text: 'A cold lemon mint does well next to melted cheese. You will find it with the fresh juices.' },
    ],
    related: ['fried-chicken', 'shawarma', 'fresh-juices'],
  },
  biriyani: {
    slug: 'biriyani',
    heading: 'Biriyani',
    title: 'Chicken & Mutton Biriyani (Biryani) | Hot N Cool UAE',
    description: 'Chicken biriyani, mutton, prawns, tandoori and veg biryani at Hot N Cool, with prices in AED. Find a branch in Dubai, Sharjah or Ajman and call to order.',
    intro: 'Spell it biriyani or biryani, the choice is the same: chicken, mutton, prawns or vegetables, with tandoori and BBQ chicken for anyone who likes theirs from the fire.',
    notes: [
      { title: 'What makes the BBQ one different?', text: 'The BBQ Chicken Biriyani is served with charcoal-grilled chicken.' },
      { title: 'Is there a vegetarian biryani?', text: 'Yes, the Veg Biriyani. Tell the branch about any allergies before you order, so that the kitchen can advise you.' },
    ],
    photo: 'biriyani-platter',
    related: ['grilled-chicken', 'hot-beverages', 'desserts'],
  },
  'hot-beverages': {
    slug: 'tea-coffee',
    heading: 'Karak tea & coffee',
    title: 'Karak Tea, Zafran Tea & Coffee | Hot N Cool UAE',
    description: 'Karak tea, fresh milk tea, zafran tea, cappuccino and Spanish latte at Hot N Cool cafeterias in Dubai, Sharjah and Ajman. See prices in AED.',
    intro: 'Karak, fresh milk tea and zafran tea for tea drinkers. Cappuccino and Spanish latte for everyone else.',
    notes: [
      { title: 'What is karak?', text: 'Strong black tea cooked with milk and sugar until it is thick and sweet. It is the everyday tea of the UAE.' },
      { title: 'And zafran?', text: 'Zafran is saffron. It gives the tea a golden colour and a gentle, floral taste.' },
      { title: 'Tea late at night', text: 'Most of our branches are open 24 hours. Check the times below before you go.' },
    ],
    related: ['desserts', 'shawarma', 'sandwiches'],
  },
  'fresh-juices': {
    slug: 'fresh-juices',
    heading: 'Fresh juices',
    title: 'Fresh Fruit Juices | Hot N Cool UAE',
    description: 'Mango, orange, avocado, watermelon and pomegranate juice, and lemon mint. See the Hot N Cool fresh juice menu with prices in AED and find your branch.',
    intro: 'Mango, orange, avocado, watermelon and pomegranate, made with fresh fruit. And a sharp lemon mint for the hottest days.',
    notes: [
      { title: 'Thick or light?', text: 'Avocado and mango are the thick, filling ones. Orange, watermelon and lemon mint are lighter and go well with food from the grill.' },
      { title: 'Something creamier', text: 'Our milkshakes run from chocolate to tender coconut.' },
    ],
    photo: 'juices-plate',
    related: ['milkshakes', 'desserts', 'grilled-chicken'],
  },
  milkshakes: {
    slug: 'milkshakes',
    heading: 'Milkshakes',
    title: 'Milkshakes: Oreo, Lotus & Chocolate | Hot N Cool UAE',
    description: 'Chocolate, Oreo, Lotus and tender coconut shakes, Abbadi and Thalassery Cocktail. See the Hot N Cool milkshake menu with prices in AED.',
    intro: 'Chocolate, Oreo and Lotus if you know what you like. Tender Coconut and Thalassery Cocktail if you grew up in Kerala, or wish you had.',
    notes: [
      { title: 'New to some of the names?', text: 'Ask your branch what goes into the Abbadi or the Thalassery Cocktail before you choose.' },
      { title: 'Allergies', text: 'Tell us about a milk, nut or wheat allergy before you order, so that the kitchen can advise you.' },
    ],
    related: ['fresh-juices', 'desserts', 'burgers'],
  },
  desserts: {
    slug: 'desserts',
    heading: 'Falooda, crepes & desserts',
    title: 'Falooda, Crepes & Desserts | Hot N Cool UAE',
    description: 'Royal Taste Falooda, mango falooda, banana strawberry crepes, pancakes and honey cake. See the Hot N Cool dessert menu with prices in AED.',
    intro: 'Falooda in two flavours, fruit salad with ice cream, and crepes and pancakes with banana.',
    notes: [
      { title: 'What is falooda?', text: 'A cold dessert somewhere between a drink and a sundae, usually layered with milk, fine noodles, basil seeds and ice cream. Ours comes as Royal Taste or mango.' },
      { title: 'With fruit', text: 'The crepes have banana and strawberry, the pancake has banana and honey, and the fruit salad comes with ice cream.' },
    ],
    related: ['milkshakes', 'hot-beverages', 'fresh-juices'],
  },
}

/* ------------------------------------------------------------------ */
/*  BachatCard.pk — sample menus (ordering feature, pehla marhala)   */
/*                                                                    */
/*  SACHAAI NOTE: Ye menus SAMPLE hain. Item names aam khanon par    */
/*  mabni hain aur qeematein PLACEHOLDER hain — ye kisi restaurant   */
/*  ki live ya confirmed qeematein NAHI hain. Restaurant ke saath    */
/*  partnership abhi nahi hui; partnership ke baad asal menu aur     */
/*  asal qeematein yahan aayein gi. Tab tak har order page par       */
/*  MENU_NOTE lazmi dikhayein, aur qeemat ko kabhi "live" na kahein. */
/*                                                                    */
/*  Merchants: khana category ke woh mashhoor naam jin par sab se    */
/*  zyada bank card offers hain (src/lib/data.ts, Dec 2026 data).    */
/* ------------------------------------------------------------------ */

export type MenuItem = {
  name: string;
  desc?: string;
  /** Sample qeemat (Rs.) — restaurant par confirm karein */
  price: number;
  category: string;
};

export const MENU_NOTE =
  "Qeematein restaurant par confirm karein — menu abhi sample hai, partnership jald aa rahi hai.";

/* Generic sample menu — jab daily-best restaurant ka apna sample
   menu maujood na ho to hero ki menu screen khaali na rahe. Items
   saaf "Sample" labelled hain, kisi restaurant ki asal qeematein
   nahi hain (upar wali SACHAAI NOTE yahan bhi laagu hai). */
export const fallbackMenu: MenuItem[] = [
  { name: "Sample Family Deal", price: 2450, category: "Sample" },
  { name: "Sample Main Course", price: 1450, category: "Sample" },
  { name: "Sample Starter", price: 650, category: "Sample" },
  { name: "Sample Drink", price: 350, category: "Sample" },
];

export const menus: Record<string, MenuItem[]> = {
  /* SUMO — Japanese / sushi (11 offers) */
  sumo: [
    { name: "California Roll (8 pcs)", desc: "Crab stick, avocado aur kheera, tobiko ke saath", price: 1450, category: "Sushi Rolls" },
    { name: "Spicy Tuna Roll (8 pcs)", desc: "Tuna, spicy mayo aur hari pyaaz", price: 1650, category: "Sushi Rolls" },
    { name: "Salmon Nigiri (4 pcs)", desc: "Taza salmon, sushi chawal par", price: 1550, category: "Sushi Rolls" },
    { name: "Prawn Tempura Roll (8 pcs)", desc: "Crispy jhinga, avocado aur eel sauce", price: 1750, category: "Sushi Rolls" },
    { name: "Chicken Teriyaki Bowl", desc: "Grilled chicken, teriyaki sauce aur chawal", price: 1350, category: "Main Course" },
    { name: "Beef Ramen Bowl", desc: "Beef broth, noodles, anda aur sabziyan", price: 1550, category: "Main Course" },
    { name: "Chicken Katsu Curry", desc: "Crispy chicken, Japanese curry aur chawal", price: 1450, category: "Main Course" },
    { name: "Edamame (Namak Wala)", desc: "Uble hue soybeans, samandari namak ke saath", price: 650, category: "Shuruaat" },
    { name: "Chicken Gyoza (6 pcs)", desc: "Pan-fried dumplings, ponzu sauce ke saath", price: 950, category: "Shuruaat" },
    { name: "Miso Soup", desc: "Tofu, seaweed aur hari pyaaz", price: 550, category: "Shuruaat" },
    { name: "Matcha Ice Cream", desc: "Green tea flavour, aik scoop", price: 650, category: "Meetha" },
    { name: "Fresh Mint Lemonade", desc: "Podina aur lemon, barf ke saath", price: 450, category: "Drinks" },
  ],

  /* Cafe Aylanto — continental cafe (10 offers) */
  "cafe-aylanto": [
    { name: "Grilled Chicken Steak", desc: "Mushroom sauce, mashed aloo aur sabziyan", price: 2250, category: "Main Course" },
    { name: "Beef Steak (Medium)", desc: "Pepper sauce aur fries ke saath", price: 3450, category: "Main Course" },
    { name: "Alfredo Pasta", desc: "Creamy white sauce, grilled chicken aur parmesan", price: 1850, category: "Pasta" },
    { name: "Arrabbiata Pasta", desc: "Tamatar aur mirch wali sauce, basil ke saath", price: 1650, category: "Pasta" },
    { name: "Margherita Pizza (Medium)", desc: "Mozzarella, tamatar sauce aur basil", price: 1750, category: "Pizza" },
    { name: "BBQ Chicken Pizza (Medium)", desc: "BBQ sauce, chicken aur pyaaz", price: 1950, category: "Pizza" },
    { name: "Caesar Salad", desc: "Grilled chicken, romaine aur caesar dressing", price: 1250, category: "Shuruaat" },
    { name: "Crispy Chicken Strips", desc: "Honey mustard dip ke saath", price: 1150, category: "Shuruaat" },
    { name: "Club Sandwich", desc: "Chicken, anda aur fries ke saath", price: 1350, category: "Sandwiches" },
    { name: "Cappuccino", desc: "Espresso aur ubla hua doodh", price: 650, category: "Coffee & Chai" },
    { name: "Cold Coffee", desc: "Blended coffee, ice cream ke saath", price: 750, category: "Coffee & Chai" },
    { name: "Chocolate Brownie", desc: "Garam brownie, vanilla ice cream ke saath", price: 850, category: "Meetha" },
  ],

  /* California Pizza — pizza (9 offers) */
  "california-pizza": [
    { name: "Chicken Tikka Pizza (Medium)", desc: "Tikka chicken, pyaaz aur hari mirch", price: 1499, category: "Pizza" },
    { name: "Chicken Fajita Pizza (Medium)", desc: "Fajita chicken, shimla mirch aur pyaaz", price: 1499, category: "Pizza" },
    { name: "Pepperoni Pizza (Medium)", desc: "Beef pepperoni aur mozzarella", price: 1699, category: "Pizza" },
    { name: "Cheese Lovers Pizza (Medium)", desc: "Extra mozzarella, cheddar ka touch", price: 1399, category: "Pizza" },
    { name: "BBQ Buzz Pizza (Large)", desc: "BBQ chicken, pyaaz aur smoky sauce", price: 2299, category: "Pizza" },
    { name: "Veggie Lovers Pizza (Medium)", desc: "Mushroom, shimla, pyaaz aur zaitoon", price: 1299, category: "Pizza" },
    { name: "Creamy Alfredo Pizza (Medium)", desc: "White sauce aur grilled chicken", price: 1599, category: "Pizza" },
    { name: "Garlic Bread (4 pcs)", desc: "Makkhan aur lehsun ke saath", price: 449, category: "Sides" },
    { name: "Chicken Wings (6 pcs)", desc: "Hot sauce ya BBQ glaze", price: 649, category: "Sides" },
    { name: "Loaded Fries", desc: "Cheese sauce, chicken aur jalapeño", price: 749, category: "Sides" },
    { name: "Chocolate Lava Cake", desc: "Andar se pighli hui chocolate", price: 499, category: "Meetha" },
    { name: "Soft Drink (500ml)", desc: "Thandi bottle", price: 250, category: "Drinks" },
  ],

  /* Eggspectation — nashta / brunch cafe (9 offers) */
  "eggspectation-restaurant-cafe": [
    { name: "Eggs Benedict", desc: "Poached anday, hollandaise sauce, muffin par", price: 1650, category: "Nashta" },
    { name: "Cheese Omelette", desc: "Teen anday, cheddar aur toast ke saath", price: 950, category: "Nashta" },
    { name: "Desi Masala Omelette", desc: "Pyaaz, tamatar, hari mirch — parathay ke saath", price: 850, category: "Nashta" },
    { name: "Buttermilk Pancakes", desc: "Maple syrup aur makkhan ke saath", price: 1250, category: "Nashta" },
    { name: "French Toast", desc: "Brioche, darcheeni aur berries", price: 1150, category: "Nashta" },
    { name: "Chicken Club Sandwich", desc: "Fries aur coleslaw ke saath", price: 1450, category: "Main Course" },
    { name: "Grilled Chicken Burger", desc: "Brioche bun, cheese aur fries", price: 1550, category: "Main Course" },
    { name: "Alfredo Pasta", desc: "Creamy sauce aur grilled chicken", price: 1750, category: "Main Course" },
    { name: "Fresh Orange Juice", desc: "Taaza nichora hua", price: 650, category: "Drinks" },
    { name: "Cappuccino", desc: "Espresso aur steamed doodh", price: 600, category: "Coffee & Chai" },
    { name: "Doodh Patti Chai", desc: "Karak, ilaichi ke saath", price: 350, category: "Coffee & Chai" },
    { name: "Fruit Parfait", desc: "Dahi, granola aur taaza phal", price: 950, category: "Meetha" },
  ],

  /* English Tea House — cafe / continental (9 offers) */
  "english-tea-house": [
    { name: "Fish & Chips", desc: "Crispy machli, tartar sauce aur fries", price: 1950, category: "Main Course" },
    { name: "Grilled Chicken with Herbs", desc: "Herb butter, sabziyan aur chawal", price: 2150, category: "Main Course" },
    { name: "Beef Burger", desc: "Cheddar, caramelised pyaaz aur fries", price: 1750, category: "Burgers" },
    { name: "Chicken Alfredo Pasta", desc: "Creamy white sauce aur parmesan", price: 1750, category: "Pasta" },
    { name: "Tomato Basil Soup", desc: "Cream ka touch, garlic bread ke saath", price: 750, category: "Shuruaat" },
    { name: "Chicken Caesar Salad", desc: "Grilled chicken aur caesar dressing", price: 1350, category: "Shuruaat" },
    { name: "High Tea Platter (2 Afraad)", desc: "Sandwiches, scones aur chai — do afraad ke liye", price: 2950, category: "High Tea" },
    { name: "Scones with Jam & Cream", desc: "Do scones, jam aur cream ke saath", price: 950, category: "High Tea" },
    { name: "English Breakfast Tea (Pot)", desc: "Doodh alag se", price: 650, category: "Coffee & Chai" },
    { name: "Cappuccino", desc: "Espresso aur frothy doodh", price: 650, category: "Coffee & Chai" },
    { name: "Chocolate Cake Slice", desc: "Dark chocolate layers", price: 750, category: "Meetha" },
    { name: "Cheesecake Slice", desc: "Baked cheesecake, berry sauce", price: 850, category: "Meetha" },
  ],

  /* Kababjees Express — fast food / BBQ (6 offers) */
  "kababjees-express": [
    { name: "Zinger Burger", desc: "Crispy chicken fillet, cheese aur sauce", price: 650, category: "Burgers" },
    { name: "Beef Smash Burger", desc: "Double patty, cheddar aur fries", price: 950, category: "Burgers" },
    { name: "Chicken Broast (2 pcs)", desc: "Fries aur bun ke saath", price: 850, category: "Broast & Fried" },
    { name: "Chicken Strips (4 pcs)", desc: "Dip sauce ke saath", price: 750, category: "Broast & Fried" },
    { name: "Chicken Tikka (Leg)", desc: "Koylon par bhuna, raita ke saath", price: 550, category: "BBQ" },
    { name: "Chicken Malai Boti (8 pcs)", desc: "Creamy marinade, naan ke saath", price: 950, category: "BBQ" },
    { name: "Seekh Kebab (4 pcs)", desc: "Beef seekh, pyaaz aur chutney", price: 850, category: "BBQ" },
    { name: "Chicken Biryani", desc: "Raita aur salad ke saath", price: 450, category: "Desi" },
    { name: "Loaded Fries", desc: "Cheese sauce aur chicken chunks", price: 650, category: "Sides" },
    { name: "Garlic Mayo Fries", desc: "Lehsun wali mayo ke saath", price: 450, category: "Sides" },
    { name: "Kulfa Falooda", desc: "Kulfa, falooda seviyan aur rooh afza", price: 550, category: "Meetha" },
    { name: "Soft Drink (500ml)", desc: "Thandi bottle", price: 250, category: "Drinks" },
  ],

  /* Kababjees — BBQ / desi restaurant (5 offers) */
  kababjees: [
    { name: "Chicken Malai Boti (8 pcs)", desc: "Cream aur cheese marinade", price: 1150, category: "BBQ" },
    { name: "Beef Seekh Kebab (4 pcs)", desc: "Koylon ki khushboo, chutney ke saath", price: 1050, category: "BBQ" },
    { name: "Chicken Tikka (Leg)", desc: "Masala marinade, raita ke saath", price: 650, category: "BBQ" },
    { name: "Mutton Chops (4 pcs)", desc: "Naram gosht, khaas masala", price: 2450, category: "BBQ" },
    { name: "Chicken Karahi (Half)", desc: "Tamatar, adrak aur hari mirch", price: 1850, category: "Desi" },
    { name: "Mutton Karahi (Half)", desc: "Desi ghee ka touch", price: 2950, category: "Desi" },
    { name: "Chicken Biryani", desc: "Aloo, raita aur salad ke saath", price: 550, category: "Desi" },
    { name: "Daal Mash Fry", desc: "Makkhan tarka ke saath", price: 650, category: "Desi" },
    { name: "Reshmi Kebab (4 pcs)", desc: "Murgh ke naram kebab", price: 950, category: "BBQ" },
    { name: "Garlic Naan", desc: "Tandoor se taaza", price: 250, category: "Roti & Naan" },
    { name: "Roghni Naan", desc: "Til aur makkhan ke saath", price: 300, category: "Roti & Naan" },
    { name: "Kheer", desc: "Mitti ke bartan mein thandi kheer", price: 450, category: "Meetha" },
  ],

  /* Cinnabon — cinnamon rolls / coffee (9 offers) */
  cinnabon: [
    { name: "Classic Cinnamon Roll", desc: "Darcheeni, brown sugar aur cream cheese frosting", price: 850, category: "Rolls" },
    { name: "Caramel Pecan Roll", desc: "Caramel aur pecan nuts ke saath", price: 1050, category: "Rolls" },
    { name: "Chocolate Roll", desc: "Chocolate filling aur frosting", price: 950, category: "Rolls" },
    { name: "Mini Rolls (4 pcs)", desc: "Chhote classic rolls, share karne ke liye", price: 1250, category: "Rolls" },
    { name: "Cinnamon Sticks (6 pcs)", desc: "Darcheeni cheeni ke saath", price: 650, category: "Rolls" },
    { name: "Cappuccino", desc: "Espresso aur steamed doodh", price: 650, category: "Coffee & Chai" },
    { name: "Cafe Latte", desc: "Naram doodh wali coffee", price: 700, category: "Coffee & Chai" },
    { name: "Iced Coffee", desc: "Thandi coffee, barf ke saath", price: 750, category: "Coffee & Chai" },
    { name: "Hot Chocolate", desc: "Cream ke saath", price: 750, category: "Coffee & Chai" },
    { name: "Chocolate Croissant", desc: "Parat dar, chocolate bhara", price: 650, category: "Bakery" },
    { name: "Blueberry Muffin", desc: "Taaza baked", price: 550, category: "Bakery" },
    { name: "Fresh Lemonade", desc: "Lemon aur podina", price: 450, category: "Drinks" },
  ],

  /* Nando's — peri peri chicken (4 offers) */
  nandos: [
    { name: "Quarter Chicken (Peri Peri)", desc: "Apni pasand ki teekhi satah chunein", price: 1450, category: "Chicken" },
    { name: "Half Chicken (Peri Peri)", desc: "Flame-grilled, aik side ke saath", price: 2450, category: "Chicken" },
    { name: "Chicken Butterfly", desc: "Boneless breast, peri sauce ke saath", price: 1950, category: "Chicken" },
    { name: "Peri Peri Wings (6 pcs)", desc: "Teekhe par, dip ke saath", price: 1150, category: "Chicken" },
    { name: "Chicken Burger", desc: "Grilled fillet, cheese aur fries", price: 1450, category: "Burgers & Wraps" },
    { name: "Chicken Wrap", desc: "Peri chicken, salad aur sauce", price: 1350, category: "Burgers & Wraps" },
    { name: "Peri Peri Fries", desc: "Peri masala chhirka hua", price: 550, category: "Sides" },
    { name: "Spicy Rice", desc: "Peri masala chawal", price: 550, category: "Sides" },
    { name: "Grilled Corn", desc: "Makkhan ke saath", price: 450, category: "Sides" },
    { name: "Caesar Salad", desc: "Chicken ke saath ya baghair", price: 1250, category: "Shuruaat" },
    { name: "Chocolate Cake Slice", desc: "Rich chocolate layers", price: 750, category: "Meetha" },
    { name: "Soft Drink (500ml)", desc: "Thandi bottle", price: 300, category: "Drinks" },
  ],

  /* P.F. Chang's Pakistan — Asian / Chinese (4 offers) */
  "p-f-changs-pakistan": [
    { name: "Chicken Lettuce Wraps", desc: "Chicken aur mushroom, lettuce cups mein", price: 1650, category: "Shuruaat" },
    { name: "Dynamite Prawns", desc: "Crispy jhingay, spicy mayo ke saath", price: 2250, category: "Shuruaat" },
    { name: "Chicken Dumplings (6 pcs)", desc: "Steam ya pan-fried", price: 1250, category: "Shuruaat" },
    { name: "Mongolian Beef", desc: "Meethi soy glaze, hari pyaaz ke saath", price: 2650, category: "Main Course" },
    { name: "Kung Pao Chicken", desc: "Moongphali, mirch aur sabziyan", price: 2150, category: "Main Course" },
    { name: "Sweet & Sour Chicken", desc: "Ananas aur shimla mirch ke saath", price: 1950, category: "Main Course" },
    { name: "Chicken Fried Rice", desc: "Anda aur hari pyaaz", price: 1450, category: "Rice & Noodles" },
    { name: "Hakka Noodles (Chicken)", desc: "Wok-tossed sabziyan aur chicken", price: 1550, category: "Rice & Noodles" },
    { name: "Hot & Sour Soup", desc: "Chicken aur sabziyan", price: 750, category: "Soup" },
    { name: "Wonton Soup", desc: "Chicken wontons, halka broth", price: 850, category: "Soup" },
    { name: "Chocolate Brownie with Ice Cream", desc: "Garam brownie, thandi ice cream", price: 950, category: "Meetha" },
    { name: "Fresh Lime Soda", desc: "Meetha ya namkeen", price: 450, category: "Drinks" },
  ],

  /* Hardee's — burgers (3 offers) */
  hardees: [
    { name: "Beef Burger (Double Patty)", desc: "Cheddar, salad aur khaas sauce", price: 1150, category: "Burgers" },
    { name: "Beef Burger (Single Patty)", desc: "Cheese aur fries ke baghair", price: 850, category: "Burgers" },
    { name: "Crispy Chicken Burger", desc: "Zinger style fillet, mayo aur lettuce", price: 750, category: "Burgers" },
    { name: "Grilled Chicken Burger", desc: "Halka option, honey mustard ke saath", price: 850, category: "Burgers" },
    { name: "Chicken Tenders (4 pcs)", desc: "Dip sauce ke saath", price: 850, category: "Chicken" },
    { name: "Chicken Wings (6 pcs)", desc: "Crispy, teekha masala", price: 750, category: "Chicken" },
    { name: "French Fries (Regular)", desc: "Namak wali crispy fries", price: 400, category: "Sides" },
    { name: "Curly Fries", desc: "Masala curly fries", price: 550, category: "Sides" },
    { name: "Onion Rings", desc: "Crispy pyaaz ke challay", price: 550, category: "Sides" },
    { name: "Chocolate Milkshake", desc: "Gara shake, whipped cream", price: 650, category: "Drinks" },
    { name: "Soft Drink (500ml)", desc: "Thandi bottle", price: 300, category: "Drinks" },
    { name: "Soft Serve Cone", desc: "Vanilla soft serve", price: 250, category: "Meetha" },
  ],

  /* Spice Bazaar — desi / Mughlai (3 offers) */
  "spice-bazaar": [
    { name: "Chicken Karahi (Half)", desc: "Tamatar aur hari mirch, adrak ke saath", price: 1950, category: "Desi" },
    { name: "Mutton Karahi (Half)", desc: "Desi ghee mein bani", price: 3250, category: "Desi" },
    { name: "Chicken Handi (Boneless)", desc: "Creamy makhni style gravy", price: 2150, category: "Desi" },
    { name: "Daal Mash Fry", desc: "Makkhan tarka", price: 750, category: "Desi" },
    { name: "Chicken Biryani", desc: "Raita aur salad ke saath", price: 650, category: "Biryani & Rice" },
    { name: "Mutton Biryani", desc: "Zafran ki khushboo", price: 1150, category: "Biryani & Rice" },
    { name: "Chicken Malai Boti (8 pcs)", desc: "Creamy kebab", price: 1250, category: "BBQ" },
    { name: "Beef Seekh Kebab (4 pcs)", desc: "Chutney aur pyaaz ke saath", price: 1150, category: "BBQ" },
    { name: "Chicken Tikka (Leg)", desc: "Koylon par bhuna", price: 750, category: "BBQ" },
    { name: "Garlic Naan", desc: "Tandoori naan, lehsun ke saath", price: 300, category: "Roti & Naan" },
    { name: "Roghni Naan", desc: "Til wala naan", price: 350, category: "Roti & Naan" },
    { name: "Gulab Jamun (4 pcs)", desc: "Garam, khoya walay", price: 550, category: "Meetha" },
  ],
};

export function hasMenu(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(menus, slug);
}

export function menuFor(slug: string): MenuItem[] | undefined {
  return menus[slug];
}

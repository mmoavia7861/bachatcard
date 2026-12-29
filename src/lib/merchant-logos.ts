/* Merchant asal logos — sirf verified official domains.
   Har entry: merchant slug -> official domain. Build time par
   scripts/fetch-merchant-logos.mjs is domain ki official website se
   asal logo download karke public/logos/ mein self-host karta hai
   (remote logo site ki CSP block kar deti thi). Domain guess nahi
   kiya gaya — har aik merchant ki asal official website se verify
   hai (27-28 Dec 2026).
   Logo sirf pehchan ke liye hai, merchant ki endorsement ka dawa nahi.
   Jis merchant ka logo yahan nahi, usay designed monogram avatar milta
   hai (MerchantAvatar) — khaali jagah ya jhooti photo kabhi nahi.
   Naye logos daily/Sunday updates mein aahista aahista add ho sakte hain:
   pehle official domain verify karo, phir yahan entry dalo. */

export type MerchantLogo = {
  /** merchant ki verified official website ka domain */
  domain: string;
};

export const merchantLogos: Record<string, MerchantLogo> = {
  "asian-wok": { domain: "asianwok.pk" },
  "bar-b-q-tonight": { domain: "barbq-tonight.com" },
  "bounce": { domain: "bounce.pk" },
  "brim": { domain: "brimburgers.pk" },
  "burger-lab": { domain: "burgerlab.com.pk" },
  "burger-oclock": { domain: "burgeroclock.com.pk" },
  "cafe-aylanto": { domain: "cafeaylanto.org" },
  "caffe-praha": { domain: "caffepraha.com" },
  "california-pizza": { domain: "californiapizza.com.pk" },
  "chaaye-khana": { domain: "chaayekhana.com" },
  "chashni": { domain: "chashni.pk" },
  "chughtai-lab": { domain: "chughtailab.com" },
  "cinepax-cinema": { domain: "cinepax.com" },
  "cinnabon": { domain: "cinnabon.pk" },
  "daraz": { domain: "daraz.pk" },
  "darul-sehat-hospital": { domain: "dsh.com.pk" },
  "dunkin": { domain: "dunkindonuts.pk" },
  "dvago": { domain: "dvago.pk" },
  "eggspectation": { domain: "eggspectation.pk" },
  "eggspectation-restaurant-cafe": { domain: "eggspectation.pk" },
  "english-tea-house": { domain: "englishteahouse.pk" },
  "espresso": { domain: "espressocoffeehouses.com" },
  "foodpanda": { domain: "foodpanda.pk" },
  "fresh-basket": { domain: "freshbasket.com.pk" },
  "fuchsia": { domain: "fuchsiapk.com" },
  "gloria-jeans-coffees": { domain: "gloriajeanscoffees.com.pk" },
  "hobnob-bakery": { domain: "hobnob.pk" },
  "howdy": { domain: "howdy.pk" },
  "kababjees": { domain: "kababjees.com" },
  "kababjees-bakers": { domain: "thekababjeesbakers.com" },
  "kababjees-express": { domain: "kababjeesexpress.com" },
  "kababjees-pizza": { domain: "kababjeespizza.com" },
  "karachi-beach-hut": { domain: "karachibeachhuts.com" },
  "karachi-beach-huts": { domain: "karachibeachhuts.com" },
  "kitchen-cuisine": { domain: "kitchencuisine.com.pk" },
  "liberty-books": { domain: "libertybooks.com" },
  "nandos": { domain: "nandos.pk" },
  "nisa-sultan": { domain: "nisasultanofficial.com" },
  "p-f-changs-pakistan": { domain: "pfchangspk.com" },
  "padelverse": { domain: "padelverse.net" },
  "paolas-cosa-nostra": { domain: "paolas.pk" },
  "pie-in-the-sky": { domain: "pieinthesky.com.pk" },
  "pieguys-pizzas": { domain: "pieguyspizzas.com" },
  "pizza-bake": { domain: "pizzabake.pk" },
  "pizza-max": { domain: "pizzamax.com.pk" },
  "rinas-kitchenette": { domain: "rinas.pk" },
  "saltn-pepper-restaurant": { domain: "saltnpepper.com.pk" },
  "shaukat-khanum-laboratories": { domain: "shaukatkhanum.org.pk" },
  "siroc": { domain: "sirocpk.com" },
  "smash-x": { domain: "smashxpk.com" },
  "soho-cafe-and-grill": { domain: "sohopakistan.com" },
  "speed-sports": { domain: "speedsports.pk" },
  "sumo": { domain: "sumo.pk" },
  "the-body-shop": { domain: "thebodyshop.pk" },
  "the-monal": { domain: "themonal.com" },
  "toni-and-guy-south-pakistan": { domain: "toniandguy.pk" },
  "tuscany-courtyard": { domain: "tuscanycourtyard.com" },
  "yum-chinese-and-thai": { domain: "yumpakistan.pk" },
  "almas-collection-jewelers": { domain: "almasjewelers.com" },
  "ghalib-restaurant": { domain: "ghalib.com.pk" },
  "the-cracking-kernel-cafe-and-deli": { domain: "thecrackingkernel.com" },
  "nine-tree-luxury-hotel-and-suites": { domain: "ninetreehotel.com.pk" },
  "junis": { domain: "junis.com.pk" },
  "tai-pan": { domain: "pchotels.com" },
  "sugreve": { domain: "sugreve.com" },
  "steak-by-cfu": { domain: "cfu.com.pk" },
  "mocca": { domain: "moccacoffees.com" },
  "evergreen": { domain: "evergreenfoods.pk" },
  "snacky": { domain: "snackyy.pk" },
  "crosta": { domain: "crosta.pk" },
  "mizaaj-restaurant": { domain: "mizaajrestaurant.com" },
  "ala-rahi": { domain: "alarahi.com.pk" },
  "coros": { domain: "coros.pk" },
  "dom-lumy": { domain: "domlumy.com" },
  "loafology-bakery-and-cafe": { domain: "loafology.com" },
  "cocochan": { domain: "cocochan.com.pk" },
  "lafanzo": { domain: "lafanzo.com" },
  "legends-arena": { domain: "legendsarena.pk" },
  "united-king": { domain: "unitedking.com" },
  "costa-coffee-pakistan": { domain: "costacoffee.pk" },
  "costa-coffee": { domain: "costacoffee.pk" },
  "od": { domain: "odpakistan.com" },
  "china-town": { domain: "chinatown.pk" },
  "tim-hortons": { domain: "timhortons.com.pk" },
  "second-cup": { domain: "secondcup.pk" },
  "readings": { domain: "readings.com.pk" },
  "lal-qila": { domain: "lalqila.com" },
  "spice-bazaar": { domain: "spicebazaar.pk" },
  "garmin-pk": { domain: "garmin.pk" },
  "novu": { domain: "novu.pk" },
  "trip-com": { domain: "trip.com" },
};

export const logoForMerchant = (slug: string): MerchantLogo | undefined =>
  merchantLogos[slug];

/* Merchant asal logos — sirf verified official domains.
   Har entry: merchant slug -> official domain jis se logo load hota hai (official site ka favicon, Google favicon
   service ke zariye taake har site ka declared icon mile). Domain guess nahi kiya gaya —
   har aik merchant ki asal official website se verify hai (27 Dec 2026).
   Logo sirf pehchan ke liye hai, merchant ki endorsement ka dawa nahi.
   Jis merchant ka logo yahan nahi, usay designed monogram avatar milta
   hai (MerchantAvatar) — khaali jagah ya jhooti photo kabhi nahi.
   Naye logos daily/Sunday updates mein aahista aahista add ho sakte hain:
   pehle official domain verify karo, phir yahan entry dalo. */

export type MerchantLogo = {
  /** merchant ki verified official website ka domain */
  domain: string;
  /** logo image ka direct URL (official site se) */
  logoUrl: string;
};

export const merchantLogos: Record<string, MerchantLogo> = {
  "asian-wok": { domain: "asianwok.pk", logoUrl: "https://www.google.com/s2/favicons?domain=asianwok.pk&sz=128" },
  "bar-b-q-tonight": { domain: "barbq-tonight.com", logoUrl: "https://www.google.com/s2/favicons?domain=barbq-tonight.com&sz=128" },
  "bounce": { domain: "bounce.pk", logoUrl: "https://www.google.com/s2/favicons?domain=bounce.pk&sz=128" },
  "brim": { domain: "brimburgers.pk", logoUrl: "https://www.google.com/s2/favicons?domain=brimburgers.pk&sz=128" },
  "burger-lab": { domain: "burgerlab.com.pk", logoUrl: "https://www.google.com/s2/favicons?domain=burgerlab.com.pk&sz=128" },
  "burger-oclock": { domain: "burgeroclock.com.pk", logoUrl: "https://www.google.com/s2/favicons?domain=burgeroclock.com.pk&sz=128" },
  "cafe-aylanto": { domain: "cafeaylanto.org", logoUrl: "https://www.google.com/s2/favicons?domain=cafeaylanto.org&sz=128" },
  "caffe-praha": { domain: "caffepraha.com", logoUrl: "https://www.google.com/s2/favicons?domain=caffepraha.com&sz=128" },
  "california-pizza": { domain: "californiapizza.com.pk", logoUrl: "https://www.google.com/s2/favicons?domain=californiapizza.com.pk&sz=128" },
  "chaaye-khana": { domain: "chaayekhana.com", logoUrl: "https://www.google.com/s2/favicons?domain=chaayekhana.com&sz=128" },
  "chashni": { domain: "chashni.pk", logoUrl: "https://www.google.com/s2/favicons?domain=chashni.pk&sz=128" },
  "chughtai-lab": { domain: "chughtailab.com", logoUrl: "https://www.google.com/s2/favicons?domain=chughtailab.com&sz=128" },
  "cinepax-cinema": { domain: "cinepax.com", logoUrl: "https://www.google.com/s2/favicons?domain=cinepax.com&sz=128" },
  "cinnabon": { domain: "cinnabon.pk", logoUrl: "https://www.google.com/s2/favicons?domain=cinnabon.pk&sz=128" },
  "daraz": { domain: "daraz.pk", logoUrl: "https://www.google.com/s2/favicons?domain=daraz.pk&sz=128" },
  "darul-sehat-hospital": { domain: "dsh.com.pk", logoUrl: "https://www.google.com/s2/favicons?domain=dsh.com.pk&sz=128" },
  "dunkin": { domain: "dunkindonuts.pk", logoUrl: "https://www.google.com/s2/favicons?domain=dunkindonuts.pk&sz=128" },
  "dvago": { domain: "dvago.pk", logoUrl: "https://www.google.com/s2/favicons?domain=dvago.pk&sz=128" },
  "eggspectation": { domain: "eggspectation.pk", logoUrl: "https://www.google.com/s2/favicons?domain=eggspectation.pk&sz=128" },
  "eggspectation-restaurant-cafe": { domain: "eggspectation.pk", logoUrl: "https://www.google.com/s2/favicons?domain=eggspectation.pk&sz=128" },
  "english-tea-house": { domain: "englishteahouse.pk", logoUrl: "https://www.google.com/s2/favicons?domain=englishteahouse.pk&sz=128" },
  "espresso": { domain: "espressocoffeehouses.com", logoUrl: "https://www.google.com/s2/favicons?domain=espressocoffeehouses.com&sz=128" },
  "foodpanda": { domain: "foodpanda.pk", logoUrl: "https://www.google.com/s2/favicons?domain=foodpanda.pk&sz=128" },
  "fresh-basket": { domain: "freshbasket.com.pk", logoUrl: "https://www.google.com/s2/favicons?domain=freshbasket.com.pk&sz=128" },
  "fuchsia": { domain: "fuchsiapk.com", logoUrl: "https://www.google.com/s2/favicons?domain=fuchsiapk.com&sz=128" },
  "gloria-jeans-coffees": { domain: "gloriajeanscoffees.com.pk", logoUrl: "https://www.google.com/s2/favicons?domain=gloriajeanscoffees.com.pk&sz=128" },
  "hobnob-bakery": { domain: "hobnob.pk", logoUrl: "https://www.google.com/s2/favicons?domain=hobnob.pk&sz=128" },
  "howdy": { domain: "howdy.pk", logoUrl: "https://www.google.com/s2/favicons?domain=howdy.pk&sz=128" },
  "kababjees": { domain: "kababjees.com", logoUrl: "https://www.google.com/s2/favicons?domain=kababjees.com&sz=128" },
  "kababjees-bakers": { domain: "thekababjeesbakers.com", logoUrl: "https://www.google.com/s2/favicons?domain=thekababjeesbakers.com&sz=128" },
  "kababjees-express": { domain: "kababjeesexpress.com", logoUrl: "https://www.google.com/s2/favicons?domain=kababjeesexpress.com&sz=128" },
  "kababjees-pizza": { domain: "kababjeespizza.com", logoUrl: "https://www.google.com/s2/favicons?domain=kababjeespizza.com&sz=128" },
  "karachi-beach-hut": { domain: "karachibeachhuts.com", logoUrl: "https://www.google.com/s2/favicons?domain=karachibeachhuts.com&sz=128" },
  "karachi-beach-huts": { domain: "karachibeachhuts.com", logoUrl: "https://www.google.com/s2/favicons?domain=karachibeachhuts.com&sz=128" },
  "kitchen-cuisine": { domain: "kitchencuisine.com.pk", logoUrl: "https://www.google.com/s2/favicons?domain=kitchencuisine.com.pk&sz=128" },
  "liberty-books": { domain: "libertybooks.com", logoUrl: "https://www.google.com/s2/favicons?domain=libertybooks.com&sz=128" },
  "nandos": { domain: "nandos.pk", logoUrl: "https://www.google.com/s2/favicons?domain=nandos.pk&sz=128" },
  "nisa-sultan": { domain: "nisasultanofficial.com", logoUrl: "https://www.google.com/s2/favicons?domain=nisasultanofficial.com&sz=128" },
  "p-f-changs-pakistan": { domain: "pfchangspk.com", logoUrl: "https://www.google.com/s2/favicons?domain=pfchangspk.com&sz=128" },
  "padelverse": { domain: "padelverse.net", logoUrl: "https://www.google.com/s2/favicons?domain=padelverse.net&sz=128" },
  "paolas-cosa-nostra": { domain: "paolas.pk", logoUrl: "https://www.google.com/s2/favicons?domain=paolas.pk&sz=128" },
  "pie-in-the-sky": { domain: "pieinthesky.com.pk", logoUrl: "https://www.google.com/s2/favicons?domain=pieinthesky.com.pk&sz=128" },
  "pieguys-pizzas": { domain: "pieguyspizzas.com", logoUrl: "https://www.google.com/s2/favicons?domain=pieguyspizzas.com&sz=128" },
  "pizza-bake": { domain: "pizzabake.pk", logoUrl: "https://www.google.com/s2/favicons?domain=pizzabake.pk&sz=128" },
  "pizza-max": { domain: "pizzamax.com.pk", logoUrl: "https://www.google.com/s2/favicons?domain=pizzamax.com.pk&sz=128" },
  "rinas-kitchenette": { domain: "rinas.pk", logoUrl: "https://www.google.com/s2/favicons?domain=rinas.pk&sz=128" },
  "saltn-pepper-restaurant": { domain: "saltnpepper.com.pk", logoUrl: "https://www.google.com/s2/favicons?domain=saltnpepper.com.pk&sz=128" },
  "shaukat-khanum-laboratories": { domain: "shaukatkhanum.org.pk", logoUrl: "https://www.google.com/s2/favicons?domain=shaukatkhanum.org.pk&sz=128" },
  "siroc": { domain: "sirocpk.com", logoUrl: "https://www.google.com/s2/favicons?domain=sirocpk.com&sz=128" },
  "smash-x": { domain: "smashxpk.com", logoUrl: "https://www.google.com/s2/favicons?domain=smashxpk.com&sz=128" },
  "soho-cafe-and-grill": { domain: "sohopakistan.com", logoUrl: "https://www.google.com/s2/favicons?domain=sohopakistan.com&sz=128" },
  "speed-sports": { domain: "speedsports.pk", logoUrl: "https://www.google.com/s2/favicons?domain=speedsports.pk&sz=128" },
  "sumo": { domain: "sumo.pk", logoUrl: "https://www.google.com/s2/favicons?domain=sumo.pk&sz=128" },
  "the-body-shop": { domain: "thebodyshop.pk", logoUrl: "https://www.google.com/s2/favicons?domain=thebodyshop.pk&sz=128" },
  "the-monal": { domain: "themonal.com", logoUrl: "https://www.google.com/s2/favicons?domain=themonal.com&sz=128" },
  "toni-and-guy-south-pakistan": { domain: "toniandguy.pk", logoUrl: "https://www.google.com/s2/favicons?domain=toniandguy.pk&sz=128" },
  "tuscany-courtyard": { domain: "tuscanycourtyard.com", logoUrl: "https://www.google.com/s2/favicons?domain=tuscanycourtyard.com&sz=128" },
  "yum-chinese-and-thai": { domain: "yumpakistan.pk", logoUrl: "https://www.google.com/s2/favicons?domain=yumpakistan.pk&sz=128" },
};

export const logoForMerchant = (slug: string): MerchantLogo | undefined =>
  merchantLogos[slug];

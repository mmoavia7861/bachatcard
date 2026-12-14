/* BachatCard guides — original Roman Urdu writing.
   Numbers yahan bhi wohi hain jo site par har jagah hain:
   25 banks aur wallets, 474 jaghein, 20 cities. */

export type GuideSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Guide = {
  slug: string;
  title: string;
  kicker: string;
  description: string;
  updated: string;
  readingTime: string;
  intro: string;
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
};

export const guides: Guide[] = [
  {
    slug: "best-discount-apps-pakistan",
    title: "Best Discount Apps in Pakistan — Konsi App Asal Mein Kaam Ki Hai?",
    kicker: "Guide",
    description:
      "Pakistan ki discount apps aur websites ka saaf muqabla — konsi free hai, konsi paisay leti hai, aur bank card walon ke liye asal mein best konsi hai. Roman Urdu mein mukammal guide.",
    updated: "14 Dec 2026",
    readingTime: "6 minute",
    intro:
      "Pakistan mein discount ke naam par bohat si apps hain — kuch free, kuch membership wali, kuch sirf voucher bechti hain. Masla ye hai ke har app apne aap ko \"best\" kehti hai. Is guide mein hum saaf saaf batayein ge ke konsi kis kaam ki hai, taake aap apne liye sahi chunein.",
    sections: [
      {
        heading: "Pehle ye samjhein: discount ki 3 qismein hain",
        paragraphs: [
          "Pakistan mein bachat ke teen tareeqay hain. Pehla: bank card discounts — jo card aap ke jeb mein pehle se hai, usi par restaurant ya shop discount deti hai. Doosra: voucher memberships — saal ki fees de kar buy-one-get-one vouchers milte hain. Teesra: QR merchant networks — app dikha kar ya scan kar ke discount milta hai, aksar paid plan ke saath.",
          "Agar aap ke paas kisi bank ka debit ya credit card hai — aur taqreeban har kisi ke paas hai — to pehli qism sab se asaan hai, kyunke is mein alag se kuch khareedna nahi parta.",
        ],
      },
      {
        heading: "Bank card wali websites aur apps",
        paragraphs: [
          "Is qism mein chand naam hain jo tamam banks ki deals aik jagah jama karte hain. In ka asal faida ye hai ke aap ko har bank ki website alag alag nahi kholni parti. Lekin in mein bhi farq hai: kuch ke numbers har page par alag hote hain, kuch purani expired deals bhi dikhate rehte hain, aur kuch categories itni ghalat hain ke pharmacy restaurant mein aur lab gym mein nazar aati hai.",
          "BachatCard.pk isi qism ki website hai — 25 banks aur wallets, 474 jaghein, 20 cities — lekin teen cheezon par khaas tawajjo ke saath: har deal par expiry date aur cap saaf likhi hoti hai, numbers poori site par aik jaisay hain, aur categories sahi hain. Aur ye Roman Urdu mein hai, taake har Pakistani asani se samajh sakay.",
        ],
        bullets: [
          "Faida: koi membership nahi, jo card hai usi par bachat",
          "Nuqsan: discount bank ki offer par munhasir hai, din aur cap ki shart hoti hai",
          "Kis ke liye best: har wo shakhs jis ke paas bank card hai",
        ],
      },
      {
        heading: "Voucher membership wali apps",
        paragraphs: [
          "Ye apps saal bhar ki membership bechti hain jis ke badlay buy-one-get-one aur percentage vouchers milte hain. Agar aap aksar doston ya khandaan ke saath bahar khana khate hain aur membership ki qeemat se zyada bachat kar lete hain, to ye faidamand ho sakti hain.",
          "Lekin hisaab pehle lagayein: membership ki fees, vouchers ki expiry, aur ye ke aap asal mein kitni dafa istemal karein ge. Bohat se log fees de kar bhool jate hain aur bachat ke bajaye nuqsan ho jata hai.",
        ],
      },
      {
        heading: "QR network wali apps",
        paragraphs: [
          "In apps ka apna merchant network hota hai — counter par app scan karo, discount lo. Jaghein bohat zyada hoti hain, lekin achi deals aksar paid plan ya kisi bank/telco bundle ke peechay hoti hain. Free tier mein aam tor par choti deals milti hain.",
          "Ye un logon ke liye theek hain jo choti dukaanon aur local jaghon par bhi discount chahte hain aur plan ki fees dene ko tayyar hain.",
        ],
      },
      {
        heading: "To phir best konsi hai?",
        paragraphs: [
          "Seedha jawab: agar aap ke paas bank card hai, to pehle muft wala tareeqa istemal karein — bank card deals. Is mein koi fees nahi, aur premium cards par 50% tak discount aam hai. Membership wali app tab lein jab hisaab saaf tor par aap ke haq mein ho.",
          "Aur jo bhi app ya website chunein, teen cheezein zaroor dekhein: deal par expiry date likhi hai ya nahi, cap (zyada se zyada kitni bachat) saaf hai ya nahi, aur numbers har page par aik jaisay hain ya nahi. Jahan ye teen cheezein ghayab hon, wahan data par bharosa mushkil hai.",
        ],
      },
    ],
    faqs: [
      {
        q: "Pakistan mein sab se best discount app konsi hai?",
        a: "Agar aap ke paas bank card hai to bank card deals wali free website sab se best hai, kyunke koi membership fees nahi. Voucher apps tab faidamand hain jab aap aksar bahar khana khate hon aur fees se zyada bachat kar lein.",
      },
      {
        q: "Kya discount apps ko card number dena chahiye?",
        a: "Bilkul nahi. Koi bhi asal discount service aap se poora card number, CVV ya banking password nahi maangti. Sirf bank aur card ki qism batana kaafi hota hai.",
      },
      {
        q: "BachatCard.pk free hai ya paid?",
        a: "BachatCard.pk bilkul free hai — koi membership, koi subscription nahi. Website ka kharcha ads se chalta hai.",
      },
    ],
  },
  {
    slug: "konsa-card-sab-se-zyada-bachat",
    title: "Konsa Bank Card Sab Se Zyada Bachat Deta Hai?",
    kicker: "Guide",
    description:
      "Premium cards par 50% tak discount, aam debit card par 15–25% — konsa card asal mein sab se zyada bachat deta hai, cap aur din ki shart samait. Roman Urdu guide.",
    updated: "14 Dec 2026",
    readingTime: "5 minute",
    intro:
      "Har bank kehta hai ke us ka card sab se best hai. Asal sach ye hai ke bachat card ki qism par munhasir hai: premium cards (Visa Infinite, Mastercard World, Signature) par sab se bari deals milti hain, jabke aam debit card par bhi kaafi bachat ho sakti hai — bas jagah sahi chunein.",
    sections: [
      {
        heading: "Premium cards: 40–50% tak discount",
        paragraphs: [
          "Sab se bari deals premium cards par hain. Bank Alfalah Premier Visa Infinite, HBL World Elite, Meezan Visa Infinite, Askari World aur JS Visa Infinite jaisay cards par mashhoor restaurants mein 40 se 50 feesad tak discount aam hai. Cap bhi bari hoti hai — aksar Rs. 10,000 se Rs. 25,000 tak.",
          "Lekin in cards ki saalana fees bhi zyada hoti hai aur aksar in ke liye bank mein khaasi raqam rakhni parti hai. Agar aap pehle se premium customer hain to ye deals sona hain; sirf discount ke liye premium card lena aam tor par faidamand nahi.",
        ],
      },
      {
        heading: "Aam debit cards: 15–30% bhi kam nahi",
        paragraphs: [
          "Khushi ki baat ye hai ke zyada tar offers debit cards par bhi chalti hain — credit card zaroori nahi. Aam debit card par khane par 15 se 30 feesad, pharmacy aur grocery par 8 se 15 feesad tak discount mil jata hai. Rs. 3,000 ke bill par 25% matlab Rs. 750 ki bachat — mahine mein chaar dafa bahar khana ho to Rs. 3,000 mahana.",
          "Islamic banks ke cards bhi peechay nahi: Meezan, Faysal Islami Noor aur MCB Islamic ke cards par weekend aur rozana ki mazboot deals hain.",
        ],
      },
      {
        heading: "Cap aur din — asal khel yahin hai",
        paragraphs: [
          "Sirf percentage dekhna kaafi nahi. Do cheezein bachat tay karti hain: cap, yani zyada se zyada kitne rupay ki bachat milegi, aur din, yani offer kis kis din chalti hai. 50% off lekin cap Rs. 2,000 ho to Rs. 10,000 ke bill par bhi bachat Rs. 2,000 hi hogi. Aur jo deal sirf Wednesday ko hai, wo Saturday ko kaam nahi aayegi.",
          "Isi liye BachatCard par har deal ke saath cap, din aur last-checked date saaf likhi hoti hai — taake counter par ja kar hairani na ho.",
        ],
        bullets: [
          "Bill chota hai to zyada percentage wala card best hai",
          "Bill bara hai to bari cap wala card jeet-ta hai",
          "Din check karein — weekend deals weekday par nahi chalti",
          "Expiry date guzri hui deal par bharosa na karein",
        ],
      },
      {
        heading: "Apne liye best card kaise chunein?",
        paragraphs: [
          "Tareeqa asaan hai: pehle dekhein aap aksar kahan kharcha karte hain — khana, grocery, pharmacy ya shopping. Phir un jaghon par apne maujooda cards ki deals muqabla karein. BachatCard ka \"Bachat Ginain\" calculator bill likhne par har card ki asal bachat gin kar tartib se laga deta hai, cap samait.",
          "Naya card sirf tab lein jab us ki saalana fees aap ki mutawaqqa bachat se kam ho. Aur yaad rakhein: discount ke chakkar mein fazool kharcha karna bachat nahi, nuqsan hai.",
        ],
      },
    ],
    faqs: [
      {
        q: "Sab se zyada discount kis card par milta hai?",
        a: "Premium cards par — Bank Alfalah Premier Visa Infinite, HBL World Elite aur Meezan Visa Infinite jaisay cards par mashhoor restaurants mein 40–50% tak discount milta hai, cap ke saath.",
      },
      {
        q: "Kya debit card par bhi discount milta hai?",
        a: "Haan, zyada tar offers debit cards par bhi chalti hain. Aam debit card par 15–30% tak discount aam hai, credit card zaroori nahi.",
      },
      {
        q: "Cap ka matlab kya hai?",
        a: "Cap ka matlab hai zyada se zyada kitni bachat milegi. Masalan 50% off, cap Rs. 5,000 — to bill kitna bhi bara ho, bachat Rs. 5,000 se zyada nahi hogi.",
      },
    ],
  },
  {
    slug: "restaurant-card-discount-guide",
    title: "Restaurant Par Card Discount Kaise Lein — Mukammal Guide",
    kicker: "Guide",
    description:
      "Counter par discount na milne ki aam wajahen aur sahi tareeqa — pehle batana, cap aur din check karna, sahi card se pay karna. Roman Urdu mein mukammal guide.",
    updated: "14 Dec 2026",
    readingTime: "5 minute",
    intro:
      "Bohat se logon ke saath hota hai: website par 50% off dekha, restaurant gaye, lekin bill par discount nahi mila. Aksar wajah restaurant ki badmashi nahi hoti — choti si ghalti hoti hai jo asani se theek ho sakti hai. Ye guide wohi tareeqa batati hai jis se discount pakka milta hai.",
    sections: [
      {
        heading: "Jaane se pehle: deal check karein",
        paragraphs: [
          "Restaurant jaane se pehle teen cheezein check kar lein: offer kis card par hai, kis din chalti hai, aur expiry date (agar bank ne di ho) kya hai. BachatCard par har deal ke saath ye cheezein likhi hoti hain. Agar deal sirf weekend ki hai aur aaj Tuesday hai, to discount nahi milega — ye pehle se pata ho to mayoosi nahi hoti.",
          "Cap bhi dekh lein. Agar cap Rs. 3,000 hai aur aap ka bill Rs. 12,000 banne wala hai, to 50% ke bawajood bachat Rs. 3,000 hi hogi. Hisaab pehle lagana hamesha behtar hai.",
        ],
      },
      {
        heading: "Counter par: pehle bata dein",
        paragraphs: [
          "Sab se aam ghalti ye hai ke log khana kha kar bill ke waqt card nikaalte hain. Sahi tareeqa: order se pehle ya bill banne se pehle staff ko bata dein ke aap falan bank ke card se pay karein ge aur discount lagana hai. Bohat se restaurants mein discount bill bante waqt system mein lagta hai — baad mein kehne par bill dobara banana parta hai, jo aksar nahi hota.",
          "Agar staff kahe ke offer nahi hai, to narmi se deal ki tafseel dikhayein — bank ka naam, card, aur expiry. Phir bhi na mane to bank ki helpline ya restaurant ke manager se baat karein, jhagra karne se kuch nahi milta.",
        ],
      },
      {
        heading: "Pay karte waqt: wohi card istemal karein",
        paragraphs: [
          "Discount usi card par milta hai jis par offer hai. Agar offer Alfalah Premier par hai aur aap HBL card se pay kar dein, to discount khatam. Cash par to bilkul nahi milta — card se pay karna shart hai.",
          "Bill par discount ki line zaroor check karein ke percentage aur cap sahi lage hain. Galti nazar aaye to wahin theek karwayein, ghar aa kar kuch nahi hota.",
        ],
        bullets: [
          "Order se pehle staff ko card discount ka bata dein",
          "Wohi card istemal karein jis par offer hai",
          "Bill par discount ki line check karein",
          "Cap se zyada bachat ki umeed na rakhein",
          "Deal deals/combos par aksar nahi chalti — pehle pooch lein",
        ],
      },
      {
        heading: "Aam wajahen jin se discount nahi milta",
        paragraphs: [
          "Pehli wajah: din ghalat — offer weekend ki thi, aap weekday gaye. Doosri: card ghalat — offer premium card par thi, aap ke paas aam debit hai. Teesri: expiry guzar chuki — purani website par deal abhi tak lagi hui thi. Chauthi: branch shamil nahi — har branch har offer mein shamil nahi hoti. Panchvi: deal pehle se discounted deal/combo par nahi chalti.",
          "In sab se bachne ka tareeqa aik hi hai: taza maloomat. BachatCard par har deal ke saath last-checked date likhi hoti hai taake aap ko pata ho maloomat kitni taza hai. Aur agar phir bhi kahin discount na mile, to hamein ghalti report karein — hum bank ki website se dobara check karein ge.",
        ],
      },
    ],
    faqs: [
      {
        q: "Restaurant par card discount lene ka sahi tareeqa kya hai?",
        a: "Order se pehle staff ko bata dein ke aap bank card se pay karein ge, bill par discount check karein, aur wohi card istemal karein jis par offer hai. Cash par discount nahi milta.",
      },
      {
        q: "Discount kyun nahi milta jabke website par likha tha?",
        a: "Aam wajahen: offer ka din mukhtalif tha, card ghalat tha, expiry guzar chuki thi, ya wo branch offer mein shamil nahi thi. Jaane se pehle din, cap aur expiry check kar lena chahiye.",
      },
      {
        q: "Kya discount har branch par milta hai?",
        a: "Zaroori nahi. Kuch offers sirf chand branches par hoti hain. Deal ki tafseel mein cities likhi hoti hain — shak ho to jaane se pehle branch ko phone kar lein.",
      },
    ],
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);

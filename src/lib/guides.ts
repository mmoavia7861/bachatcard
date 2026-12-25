/* BachatCard guides — original Roman Urdu writing.
   Numbers yahan bhi wohi hain jo site par har jagah hain:
   25 banks aur wallets, 1313 jaghein, 26 cities. */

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
          "BachatCard.pk isi qism ki website hai — 25 banks aur wallets, 1313 jaghein, 26 cities — lekin teen cheezon par khaas tawajjo ke saath: har deal par expiry date aur cap saaf likhi hoti hai, numbers poori site par aik jaisay hain, aur categories sahi hain. Aur ye Roman Urdu mein hai, taake har Pakistani asani se samajh sakay.",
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
  {
    slug: "easypaisa-jazzcash-discount-guide",
    title: "Easypaisa Aur JazzCash Card Discount — Wallet Par Bachat Kaise Milegi?",
    kicker: "Guide",
    description:
      "Easypaisa, JazzCash, SadaPay aur NayaPay card par discount kaise milega — card order aur activate karna, cap aur din ki shartein, aur deals dhoondna.",
    updated: "14 Dec 2026",
    readingTime: "5 minute",
    intro:
      "Bohat se logon ke paas bank account se pehle Easypaisa ya JazzCash wallet hota hai — aur khushi ki baat ye hai ke in wallets ke cards par bhi asal discounts milte hain. BachatCard par is waqt Easypaisa ki 45 aur JazzCash ki 44 verified deals listed hain, SadaPay ki 6 aur NayaPay ki 23. Ye guide batati hai ke wallet card par bachat asal mein kaise milti hai aur kahan dhoka ho sakta hai.",
    sections: [
      {
        heading: "Pehle card, phir discount",
        paragraphs: [
          "Wallet app hona aur wallet card hona do alag cheezein hain. Zyada tar restaurant aur shop deals physical ya virtual card se pay karne par milti hain, sirf app se paisay bhejne par nahi. Is liye pehla qadam ye hai ke apni wallet app mein card wala hissa kholein, wahan se card order karein, aur card milne par app ki hidayat ke mutabiq usay activate kar lein.",
          "Card ki fees, delivery ka waqt aur activation ka tareeqa har wallet ka apna hota hai aur waqt ke saath badal bhi sakta hai — is liye order karne se pehle fees app mein check karein, kisi purani video ya dost ki baat par bharosa na karein. Card activate ho jaye to wallet mein utni raqam zaroor rakhein jitna bill banne wala hai, warna counter par payment ruk jayegi aur discount bhi gaya.",
        ],
      },
      {
        heading: "Deals kahan listed hain?",
        paragraphs: [
          "BachatCard par har wallet ka apna page hai: Easypaisa ki deals /banks/easypaisa par aur JazzCash ki /banks/jazzcash par milti hain, isi tarah SadaPay aur NayaPay ke pages bhi hain. Wahan har deal ke saath jagah ka naam, sheher, discount, cap aur din likhe hote hain. Agar aap kisi khaas jagah ja rahe hain to /deals par ja kar apna wallet chun lein, sirf wohi deals nazar aayein gi jo aap ke kaam ki hain.",
          "Aik imaandari wali baat: NayaPay ki deals un ke official Facebook aur Instagram se li gayi hain, jabke baaki deals banks aur wallets ki official websites se verified hain. Jahan kisi deal par cap ya expiry nahi di gayi, wahan site par saaf \"bank se confirm karein\" likha hai — aisi deal par jaane se pehle app ya helpline se confirm kar lena behtar hai.",
        ],
      },
      {
        heading: "Sunday aur PayPak type campaigns samjhein",
        paragraphs: [
          "Wallets aksar khaas campaigns chalate hain — masalan kisi khaas din, jaise Sunday, par zyada discount, ya kisi khaas payment tareeqay, jaise PayPak card se pay karne, par alag offer. Ye campaigns aam rozana deals se alag hoti hain: in ki muddat choti hoti hai, jaghein mehdood hoti hain, aur shartein sakht hoti hain.",
          "Is liye campaign dekh kar foran khush na hon — pehle ye parhein ke offer kis din hai, card se pay karna hai ya QR scan karna hai, aur cap kitni hai. QR se pay karne wali offer card swipe karne par nahi milegi, aur card wali offer QR par nahi chalegi. Payment ka tareeqa ghalat ho to discount khatam, chahe wallet wohi ho.",
        ],
        bullets: [
          "Card order karne se pehle fees app mein check karein",
          "Card activate kiye baghair discount nahi milega",
          "Deal ka din aur payment ka tareeqa — card ya QR — pehle parhein",
          "Cap aur expiry na likhi ho to wallet se confirm karein",
          "Counter par bill se pehle bata dein ke wallet card se pay karein ge",
        ],
      },
      {
        heading: "Cap, din aur minimum bill — wallet par bhi wohi usool",
        paragraphs: [
          "Wallet deals par bhi wohi shartein lagti hain jo bank cards par: cap yani zyada se zyada kitni bachat, valid din yani offer kis din chalti hai, aur kabhi kabhi minimum bill yani itne rupay se kam bill par discount nahi. Percentage bara dekh kar hisaab lagaye baghair na jayein — cap choti ho to asal bachat bhi choti hogi.",
          "Counter par sahi tareeqa yehi hai: order ya bill se pehle staff ko bata dein ke aap Easypaisa ya JazzCash card se pay karein ge aur discount lagana hai. Bill par discount ki line check karein, phir pay karein. Aur yaad rakhein, BachatCard koi card number nahi maangta aur site bilkul free hai — sirf wallet ka naam chunna kaafi hai.",
        ],
      },
    ],
    faqs: [
      {
        q: "Kya sirf Easypaisa ya JazzCash app se discount mil jata hai?",
        a: "Aam tor par nahi — zyada tar deals wallet ke card se pay karne par milti hain. Kuch campaigns QR payment par bhi hoti hain, is liye har deal mein payment ka tareeqa parhna zaroori hai.",
      },
      {
        q: "Wallet card ki fees kitni hoti hai?",
        a: "Fees har wallet ki alag hoti hai aur badal bhi sakti hai, is liye hum yahan koi number nahi likhte. Card order karne se pehle fees apni app mein check karein.",
      },
      {
        q: "Easypaisa aur JazzCash ki deals kahan dekhoon?",
        a: "BachatCard par /banks/easypaisa aur /banks/jazzcash par dono ki tamam verified deals listed hain — Easypaisa ki 45 aur JazzCash ki 44, cap aur din samait.",
      },
    ],
  },
  {
    slug: "cap-aur-din-samjhein",
    title: "Cap Aur Din Samjhein — Restaurant Discount Ka Sahi Hisaab",
    kicker: "Guide",
    description:
      "50% off, cap Rs. 3,000 — asal bachat kitni hogi? Bill se pehle hisaab lagana, valid din, minimum bill aur dine-in banam delivery ka farq samjhein.",
    updated: "14 Dec 2026",
    readingTime: "5 minute",
    intro:
      "Restaurant discount mein sab se bari ghalat fehmi percentage ko dekh kar hoti hai. Asal bachat do cheezein tay karti hain: cap, yani zyada se zyada kitne rupay bachain ge, aur din, yani offer kis din chalti hai. Ye guide dono ka hisaab misaalon ke saath samjhati hai, taake bill aane par hairani na ho.",
    sections: [
      {
        heading: "Cap ka hisaab: 50% off, cap Rs. 3,000",
        paragraphs: [
          "Maan lein aik deal hai: 50% off, cap Rs. 3,000. Agar aap ka bill Rs. 4,000 hai to 50% matlab Rs. 2,000 ki bachat — cap se kam hai, is liye poori milegi. Bill Rs. 6,000 ho to 50% bilkul Rs. 3,000 banta hai, cap tak poora faida mila. Lekin bill Rs. 10,000 ho jaye to 50% Rs. 5,000 banta hai, magar cap Rs. 3,000 hai — bachat Rs. 3,000 hi hogi, yani asal mein 30% off mila.",
          "Is hisaab se aik usool nikalta hai: cap tak pohnchne ke liye bill cap ka dugna hona chahiye jab discount 50% ho. Us se bara bill bachat nahi barhata. Agar khandaan bara hai aur bill cap se bohat oopar jane wala hai, to kabhi kabhi do alag cards par alag bills karwana zyada faidamand hota hai — lekin ye restaurant ki policy par hai, pehle pooch lein, zabardasti na karein.",
        ],
      },
      {
        heading: "Valid din aur minimum bill",
        paragraphs: [
          "Doosri shart din hai. Kuch deals sirf weekend par, kuch sirf kisi khaas weekday par, aur kuch rozana chalti hain. Jo deal Sunday ki hai wo Saturday ko nahi milegi, chahe card wohi ho aur jagah wohi. Jaane se pehle din check karna do minute ka kaam hai, lekin yehi do minute sab se zyada mayoosi bachate hain.",
          "Teesri shart minimum bill hai: kuch offers mein likha hota hai ke discount sirf itne rupay ya us se zyada ke bill par milega. Misaal ke tor par minimum bill Rs. 2,000 ho aur aap ka bill Rs. 1,800 banay, to discount nahi milega — chahe percentage kitna bhi bara ho. Aisi surat mein kabhi kabhi aik choti si cheez aur order kar ke minimum poora karna faidamand ho sakta hai, lekin sirf tab jab wo cheez asal mein chahiye ho.",
        ],
        bullets: [
          "Bill cap ke dugne ke aas paas ho to 50% ka poora faida milta hai",
          "Din ghalat ho to discount bilkul nahi milta",
          "Minimum bill se kam bill par offer nahi chalti",
          "Cap ya expiry na likhi ho to bank se confirm karein",
        ],
      },
      {
        heading: "Dine-in, takeaway aur delivery — farq samjhein",
        paragraphs: [
          "Har deal har tareeqay par nahi chalti. Kuch offers sirf dine-in, yani restaurant mein baith kar khane, par hoti hain; takeaway par nahi. Kuch delivery par bhi chalti hain lekin sirf restaurant ki apni delivery par, kisi teesri app ke zariye mangwane par nahi. Deal ki tafseel mein ye likha hota hai — order karne se pehle parh lein.",
          "BachatCard par ordering abhi order-request ki surat mein hai, yani aap ki darkhwast restaurant tak jati hai, pakki booking nahi hoti. Is liye delivery par discount ki umeed ho to order se pehle restaurant se confirm kar lein ke card discount delivery bill par lagega ya nahi. Confirm kiye baghair farz kar lena hi aksar jhagre ki wajah banta hai.",
        ],
      },
      {
        heading: "Counter par pehle batayein, bill check karein",
        paragraphs: [
          "Sahi tareeqa ye hai: order se pehle ya kam az kam bill banne se pehle staff ko bata dein ke aap kis bank ke card se pay karein ge aur discount lagana hai. Bohat si jaghon par discount bill bante waqt system mein lagta hai; bill ban jane ke baad kehne par dobara bill banana parta hai, jo aksar staff nahi karta. Pay karte waqt wohi card istemal karein jis par offer hai — doosra card ya cash chalega to discount khatam.",
          "Bill aaye to discount ki line zaroor dekhein: percentage sahi laga, cap se zyada to nahi kata, aur total wohi hai jo aap ne hisaab lagaya tha. Galti ho to wahin, pay karne se pehle, theek karwayein.",
        ],
      },
      {
        heading: "Discount na mile to kya karein?",
        paragraphs: [
          "Pehle sakoon se wajah poochein: din ghalat hai, card ghalat hai, branch shamil nahi, ya offer khatam ho chuki hai? Aksar wajah inhi mein se aik hoti hai aur staff bata deta hai. Agar deal BachatCard par listed hai aur tamam shartein poori hain, to deal ki tafseel dikha kar manager se baat karein — narmi se, jhagre se kuch nahi milta.",
          "Phir bhi discount na mile to bill ki raseed sambhal kar rakhein aur apne bank ki helpline par shikayat darj karwayein, kyunke offer bank ki taraf se hoti hai. Aur BachatCard par us deal par ghalti report kar dein — hum bank ki official website se dobara check kar ke maloomat durust kar dein ge. Jahan site par \"bank se confirm karein\" likha ho, wahan pehle se confirm karna hi behtareen hifazat hai.",
        ],
      },
    ],
    faqs: [
      {
        q: "50% off, cap Rs. 3,000 ho to Rs. 10,000 ke bill par kitni bachat hogi?",
        a: "Rs. 3,000 ki. 50% to Rs. 5,000 banta hai lekin cap zyada se zyada bachat tay karti hai, is liye asal discount 30% ke barabar hoga.",
      },
      {
        q: "Kya discount takeaway aur delivery par bhi milta hai?",
        a: "Har deal par nahi. Kuch offers sirf dine-in par hoti hain. Deal ki tafseel parhein aur shak ho to order se pehle restaurant se confirm kar lein.",
      },
      {
        q: "Discount na mile to sab se pehle kya karoon?",
        a: "Sakoon se wajah poochein — din, card ya branch ka masla aam hai. Shartein poori hon to manager se baat karein, raseed sambhalein, bank helpline par shikayat karein aur BachatCard par ghalti report karein.",
      },
    ],
  },
  {
    slug: "islamic-bank-card-discounts",
    title: "Islamic Bank Card Discounts — Meezan, Faysal Aur Doosre Banks Ki Deals",
    kicker: "Guide",
    description:
      "Islamic bank cards par bhi mazboot discounts milte hain — Meezan, Faysal, MCB Islamic samait listed banks, debit card deals aur sahi card chunna.",
    updated: "14 Dec 2026",
    readingTime: "5 minute",
    intro:
      "Bohat se log samajhte hain ke card discounts sirf conventional banks par milte hain. Asal mein Islamic banks ke cards par bhi kaafi deals hain. BachatCard par is waqt saat Islamic banks listed hain: Meezan, Faysal, MCB Islamic, BankIslami, Dubai Islamic, Al Baraka aur Bank Makramah — kul 25 banks aur wallets aur 2258 verified deals ka hissa.",
    sections: [
      {
        heading: "Listed Islamic banks aur un ki deals",
        paragraphs: [
          "BachatCard par har Islamic bank ka apna page hai jahan us ki tamam deals jagah, sheher, discount, cap aur din ke saath listed hain. Deals ki qismein wohi hain jo baaki banks ki: khana peena, shopping, sehat aur pharmacy, aur doosri categories. Har bank ki deals alag hoti hain — kisi ki taqat weekend restaurant deals mein hai, kisi ki rozana ki choti bachat mein — is liye muqabla apne kharch ke hisaab se karein.",
          "Aik aur faida: site ki 408 deals pura Pakistan, yani nationwide, mein milti hain, aur baaki 26 cities mein phaili hui hain. Agar aap chotay sheher mein hain to pehle ye dekhein ke aap ke bank ki deals aap ke sheher ya nationwide mein hain ya nahi — sirf percentage dekhna kaafi nahi.",
        ],
      },
      {
        heading: "Debit cards par bhi deals milti hain",
        paragraphs: [
          "Islamic banking mein bohat se log credit card ke bajaye debit card istemal karte hain, aur achi baat ye hai ke zyada tar offers debit cards par bhi chalti hain. Aam debit card par 15 se 30 feesad tak discount aam hai, jabke premium cards par 40 se 50 feesad tak mil sakta hai, cap ke saath. Yani sirf discount ke liye credit card lena zaroori nahi.",
          "Har deal mein saaf likha hota hai ke wo kis card par hai — debit, credit ya koi khaas premium card. Jaane se pehle ye zaroor check karein ke aap ke paas wohi card hai jis par offer hai, kyunke ghalat card par discount nahi milta.",
        ],
        bullets: [
          "Saat Islamic banks listed: Meezan, Faysal, MCB Islamic, BankIslami, Dubai Islamic, Al Baraka, Bank Makramah",
          "Debit cards par bhi zyada tar deals chalti hain",
          "Aam debit par 15–30%, premium par 40–50% tak, cap ke saath",
          "Har deal par cap, din aur sheher saaf likha hota hai",
        ],
      },
      {
        heading: "Shariah ke baare mein saaf baat",
        paragraphs: [
          "Yahan aik zaroori wazahat: BachatCard koi deeni idara nahi aur hum kisi deal ke Shariah ke mutabiq honay ya na honay par koi fatwa ya daawa nahi karte. Hum sirf wo deals dikhate hain jo in banks ki official websites par listed hain, bilkul waisay jaisay bank ne likhi hain.",
          "Agar aap ke liye ye sawal ahem hai ke kisi khaas offer ka istemal aap ke liye durust hai ya nahi, to is ka jawab apne bank se confirm karein — bank ke paas apni products ki Shariah manzoori ki tafseel hoti hai. Humari zimmedari sirf itni hai ke maloomat saaf, taza aur imaandari se pesh karein; jahan cap ya expiry bank ne nahi di, wahan site par \"bank se confirm karein\" likha hota hai.",
        ],
      },
      {
        heading: "Apne liye sahi Islamic card kaise chunein?",
        paragraphs: [
          "Tareeqa wohi hai jo har card ke liye hai: pehle dekhein aap aksar kahan kharcha karte hain — khana, grocery, pharmacy ya shopping — aur kis sheher mein. Phir un jaghon par mukhtalif Islamic banks ki deals ka muqabla karein, cap aur din samait. Sirf bara percentage dekh kar card na lein; cap choti ho ya deal sirf kisi aisay din ho jab aap bahar nahi jate, to bachat kagaz par hi reh jayegi.",
          "Is kaam ko asaan karne ke liye BachatCard par /konsa-card quiz hai, jahan aap apni pasand mein Islamic banking ki preference chun sakte hain — phir tajweez sirf Islamic banks ke cards mein se aayegi. Aur yaad rakhein, site bilkul free hai aur koi card number nahi manga jata; sirf bank aur card ki qism batana kaafi hai.",
        ],
      },
    ],
    faqs: [
      {
        q: "Kya Islamic bank ke debit card par discount milta hai?",
        a: "Haan, zyada tar offers debit cards par bhi chalti hain. Aam debit card par 15–30% tak discount aam hai, credit card zaroori nahi.",
      },
      {
        q: "Kya ye deals Shariah ke mutabiq hain?",
        a: "Hum is par koi fatwa ya daawa nahi karte. Deals in banks ki official websites par listed hain; kisi offer ke baare mein deeni rehnumai ke liye apne bank se confirm karein.",
      },
      {
        q: "Konsa Islamic bank sab se zyada bachat deta hai?",
        a: "Ye aap ke sheher aur kharch par munhasir hai — kisi bank ki deals khane par mazboot hain, kisi ki shopping par. /konsa-card quiz mein Islamic preference chun kar apne liye muqabla kar lein.",
      },
    ],
  },
  {
    slug: "50-percent-off-ka-matlab",
    title: "50% Off Ka Asal Matlab — Cap, Minimum Bill Aur Chhupi Shartein",
    kicker: "Guide",
    description:
      "\"50% off\" sun kar bill aadha samajhna ghalti hai — cap, minimum bill, selected items, tax aur \"up to\" wali zabaan ka asal matlab misaalon ke saath.",
    updated: "14 Dec 2026",
    readingTime: "5 minute",
    intro:
      "\"50% off\" Pakistan ki sab se zyada boli jane wali aur sab se zyada ghalat samjhi jane wali line hai. Is ka matlab hamesha bill aadha hona nahi hota. Is guide mein hum wo tamam shartein khol kar batayein ge jo chotay harfon mein likhi hoti hain, taake aap pehle se jaan lein ke asal bachat kitni hogi.",
    sections: [
      {
        heading: "Cap: 50% ki had",
        paragraphs: [
          "Sab se pehli shart cap hai — zyada se zyada kitne rupay ki bachat milegi. Misaal: 50% off, cap Rs. 2,000. Bill Rs. 3,000 ho to bachat Rs. 1,500, poora 50% mila. Bill Rs. 8,000 ho to 50% Rs. 4,000 banta hai lekin cap ki wajah se bachat Rs. 2,000 hi hogi — yani asal mein sirf 25% off. Percentage wohi raha, bachat aadhi reh gayi.",
          "Isi liye samajhdar khareedar percentage nahi, cap dekhta hai. Chotay bill par bara percentage jeet-ta hai, baray bill par bari cap. BachatCard par har deal ke saath cap saaf likhi hoti hai, aur jahan bank ne cap nahi di wahan \"bank se confirm karein\" likha hota hai — andaza lagane ke bajaye confirm karna behtar hai.",
        ],
      },
      {
        heading: "\"Up to 50%\" aur selected items",
        paragraphs: [
          "Doosri chaal \"up to\" wali zabaan hai. \"Up to 50% off\" ka matlab hai zyada se zyada 50% — kuch cheezon par 50%, kuch par 20%, kuch par shayad bilkul nahi. Aksar sab se bari chhoot sirf chand khaas items ya kisi khaas card par hoti hai, aur aam card par us se kam milti hai. Board par bara number dekh kar ye farz na karein ke aap ki har cheez par wohi lagega.",
          "Isi se judi shart selected items ya menu exclusion hai: kuch deals mein deals, combos, drinks ya khaas dishes shamil nahi hotin. Order karne se pehle pooch lein ke discount kin cheezon par lagega. Bill ke baad pata chale ke aadhi cheezein excluded thin, to 50% wali khushi 20% par aa jati hai.",
        ],
        bullets: [
          "\"50% off\" aur \"up to 50% off\" aik cheez nahi",
          "Deals aur combos aksar discount se bahar hotay hain",
          "Bara percentage aksar sirf premium card par hota hai",
          "Order se pehle poochein: discount kin items par lagega?",
        ],
      },
      {
        heading: "Minimum bill, tax aur service charges",
        paragraphs: [
          "Teesri shart minimum bill hai: discount sirf tab milega jab bill aik tay shuda raqam se zyada ho. Minimum se aik rupaya kam bill bhi ho to offer nahi chalegi. Is liye bill ka andaza pehle laga lein, khaas tor par jab sirf do log khana kha rahe hon aur bill chota banne wala ho.",
          "Chauthi baat tax aur service charges ki hai. Aam tor par discount khane ki qeemat, yani subtotal, par lagta hai — tax aur service charges par nahi, wo poori raqam par lagte hain. Isi liye bill dekh kar lagta hai ke 50% ke bawajood total aadha nahi hua. Ye har jagah ka usool aik jaisa nahi hota, is liye shak ho to bank ya merchant se confirm karein, aur bill par discount ki line parh kar tasalli kar lein.",
        ],
      },
      {
        heading: "Do deals aik saath nahi, aur expiry",
        paragraphs: [
          "Panchvi shart: do offers aik saath nahi chaltin. Agar jagah par pehle se koi deal ya combo chal raha hai to bank card discount us par nahi lagega — dono mein se jo zyada faidamand ho, wohi chunein. Isi tarah do bankon ke cards ka discount aik bill par jama nahi hota.",
          "Aakhri aur sab se ahem shart expiry hai. Har offer ki aik muddat hoti hai; muddat guzar jaye to board par likha 50% bhi kaam nahi aata. Purani websites aur puranay screenshots par lagi deals isi liye dhoka deti hain. BachatCard par har deal ke saath expiry, jahan bank ne di ho, aur last-checked date likhi hoti hai — 2258 verified deals mein se jo khatam ho jaye, wo hata di jati hai, taake aap ka waqt aur paisa dono bachain.",
        ],
      },
    ],
    faqs: [
      {
        q: "\"Up to 50% off\" ka matlab kya hai?",
        a: "Matlab zyada se zyada 50% — kuch items ya cards par 50%, baaki par us se kam. Har cheez par 50% milna zaroori nahi, is liye order se pehle pooch lein.",
      },
      {
        q: "50% off ke bawajood bill aadha kyun nahi hota?",
        a: "Aam wajahen cap, excluded items, aur tax/service charges hain — discount aam tor par subtotal par lagta hai, tax par nahi. Bill par discount ki line check karne se wajah saaf ho jati hai.",
      },
      {
        q: "Kya do discounts aik bill par mil sakte hain?",
        a: "Aam tor par nahi. Restaurant ki apni deal aur bank card discount, ya do bankon ke discounts, aik saath nahi chalte — jo zyada faidamand ho wohi chunein.",
      },
    ],
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);

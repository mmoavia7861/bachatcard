/* ------------------------------------------------------------------ */
/*  Card fees aur eligibility — sirf bank ki OFFICIAL website /       */
/*  Schedule of Charges se (30 Dec 2026). Jo fee official source par  */
/*  nahi mili, us card ki entry yahan nahi hai — page par saaf        */
/*  "Bank se confirm karein" likha aata hai. Kuch invent nahi.        */
/* ------------------------------------------------------------------ */

export type CardFee = {
  annualFee: number | null; // Rs, jaisa official source par likha
  feeNote?: string | null; // masalan "+ FED", "pehle saal muft shart ke saath"
  joiningFee?: number | null;
  eligibility?: string | null; // Roman Urdu short
  sourceUrl: string | null;
  checked: string; // ISO date
};

export const cardFees: Record<string, CardFee> = {
  "al-baraka-al-baraka-paypak-debit-card": {
    "annualFee": 2500,
    "feeNote": "SOC Jul-Dec 2026; issuance muft; fee advance mein",
    "joiningFee": 0,
    "eligibility": null,
    "sourceUrl": "https://www.albaraka.com.pk/uploads/Schedule-of-Charges-(Jul-Dec-2026)-English.pdf",
    "checked": "2026-12-30"
  },
  "al-baraka-al-baraka-platinum-debit-card": {
    "annualFee": 12000,
    "feeNote": "SOC Jul-Dec 2026 (Mastercard Platinum); issuance muft; fee advance mein",
    "joiningFee": 0,
    "eligibility": null,
    "sourceUrl": "https://www.albaraka.com.pk/uploads/Schedule-of-Charges-(Jul-Dec-2026)-English.pdf",
    "checked": "2026-12-30"
  },
  "askari-bank-askari-classic-credit-card": {
    "annualFee": 5500,
    "feeNote": "SOC Jul-Dec 2026; issuance/renewal ke 2 mahine mein limit ka 50% istemal ho to 50% fee waiver",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://askaribank.com/gallery/Adendum-Schedule-of-Bank-Charges-H2-Effective-July-01-2026.pdf",
    "checked": "2026-12-30"
  },
  "askari-bank-askari-visa-gold-debit-card": {
    "annualFee": 4000,
    "feeNote": "Official KFS Jul 2026: issuance/annual/replacement Rs 4,000 (kuch accounts par pehli issuance muft)",
    "joiningFee": 4000,
    "eligibility": null,
    "sourceUrl": "https://askaribank.com/gallery/AKBL_KFS_July_01_2026_updated.pdf",
    "checked": "2026-12-30"
  },
  "askari-bank-askari-visa-signature-debit-card": {
    "annualFee": 22000,
    "feeNote": "Official KFS Jul 2026: issuance/annual/replacement Rs 22,000; required quarterly avg balance ho to fee nahi lagti (+ FED warna)",
    "joiningFee": 22000,
    "eligibility": "Quarterly avg relationship balance Rs 50 lakh",
    "sourceUrl": "https://askaribank.com/gallery/AKBL_KFS_July_01_2026_updated.pdf",
    "checked": "2026-12-30"
  },
  "askari-bank-askari-world-and-corporate-mastercard-credit-card": {
    "annualFee": null,
    "feeNote": "Combined entry: World Rs 25,000/saal, Corporate Rs 5,500/saal (SOC Jul-Dec 2026); ek fee assign nahi ki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://askaribank.com/gallery/Adendum-Schedule-of-Bank-Charges-H2-Effective-July-01-2026.pdf",
    "checked": "2026-12-30"
  },
  "askari-bank-askari-world-mastercard-credit-card": {
    "annualFee": 25000,
    "feeNote": "SOC Jul-Dec 2026; annual fee waiver nahi",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://askaribank.com/gallery/Adendum-Schedule-of-Bank-Charges-H2-Effective-July-01-2026.pdf",
    "checked": "2026-12-30"
  },
  "askari-bank-visa-signature-debit-card": {
    "annualFee": 22000,
    "feeNote": "Official KFS Jul 2026: issuance/annual/replacement Rs 22,000; required quarterly avg balance ho to fee nahi lagti (+ FED warna)",
    "joiningFee": 22000,
    "eligibility": "Quarterly avg relationship balance Rs 50 lakh",
    "sourceUrl": "https://askaribank.com/gallery/AKBL_KFS_July_01_2026_updated.pdf",
    "checked": "2026-12-30"
  },
  "bank-al-habib-al-habib-visa-platinum-debit-card": {
    "annualFee": 10000,
    "feeNote": "SOC Jul-Dec 2026: issuance/annual/replacement primary Rs 10,000",
    "joiningFee": 10000,
    "eligibility": null,
    "sourceUrl": "https://www.bankalhabib.com/files/download/reports/SOC-july-dec-2026-english.pdf",
    "checked": "2026-12-30"
  },
  "bank-al-habib-al-habib-visa-signature-debit-card": {
    "annualFee": 23000,
    "feeNote": "SOC Jul-Dec 2026: issuance/annual/replacement primary Rs 23,000",
    "joiningFee": 23000,
    "eligibility": null,
    "sourceUrl": "https://www.bankalhabib.com/files/download/reports/SOC-july-dec-2026-english.pdf",
    "checked": "2026-12-30"
  },
  "bank-al-habib-bank-al-habib-platinum-credit-card": {
    "annualFee": 20000,
    "feeNote": "FED ke baghair; 60 din mein Rs 2 lakh kharch par fee Rs 2,000, 90 din mein Rs 2.5 lakh par poori reversal",
    "joiningFee": null,
    "eligibility": "Mojooda (existing) customers ke liye",
    "sourceUrl": "https://www.bankalhabib.com/platinum-creditcard-soc",
    "checked": "2026-12-30"
  },
  "bank-al-habib-bank-al-habib-visa-platinum-debit-card": {
    "annualFee": 10000,
    "feeNote": "SOC Jul-Dec 2026: issuance/annual/replacement primary Rs 10,000",
    "joiningFee": 10000,
    "eligibility": null,
    "sourceUrl": "https://www.bankalhabib.com/files/download/reports/SOC-july-dec-2026-english.pdf",
    "checked": "2026-12-30"
  },
  "bank-alfalah-bank-alfalah-mastercard-optimus-credit-card": {
    "annualFee": 17000,
    "feeNote": "SOC Jul-Dec 2026, FED/sales tax alag",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://prodbaf.blob.core.windows.net/data/Schedule%20of%20Charges%20July%20-%20Dec%202026%20(conventional).pdf",
    "checked": "2026-12-30"
  },
  "bank-alfalah-bank-alfalah-new-visa-classic-credit-card": {
    "annualFee": 7000,
    "feeNote": "SOC Jul-Dec 2026 (Visa Classic), FED/sales tax alag",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://prodbaf.blob.core.windows.net/data/Schedule%20of%20Charges%20July%20-%20Dec%202026%20(conventional).pdf",
    "checked": "2026-12-30"
  },
  "bank-alfalah-bank-alfalah-new-visa-gold-credit-card": {
    "annualFee": 14000,
    "feeNote": "SOC Jul-Dec 2026 (Visa Gold), FED/sales tax alag",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://prodbaf.blob.core.windows.net/data/Schedule%20of%20Charges%20July%20-%20Dec%202026%20(conventional).pdf",
    "checked": "2026-12-30"
  },
  "bank-alfalah-bank-alfalah-new-visa-platinum-credit-card": {
    "annualFee": 23000,
    "feeNote": "SOC Jul-Dec 2026 (Platinum), FED/sales tax alag",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://prodbaf.blob.core.windows.net/data/Schedule%20of%20Charges%20July%20-%20Dec%202026%20(conventional).pdf",
    "checked": "2026-12-30"
  },
  "bank-alfalah-bank-alfalah-premier-new-visa-platinum-credit-card": {
    "annualFee": 0,
    "feeNote": "SOC Jul-Dec 2026: Premier customers ke liye; quarterly avg balance criteria na ho to Rs 5,750/quarter + FED/sales tax",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://prodbaf.blob.core.windows.net/data/Schedule%20of%20Charges%20July%20-%20Dec%202026%20(conventional).pdf",
    "checked": "2026-12-30"
  },
  "bank-alfalah-bank-alfalah-premier-visa-infinite-debit-card": {
    "annualFee": 0,
    "feeNote": "SOC Jul-Dec 2026: Alfalah Infinite customers ke tamam cards muft likha hai; eligibility criteria SOC se confirm karein",
    "joiningFee": 0,
    "eligibility": null,
    "sourceUrl": "https://prodbaf.blob.core.windows.net/data/Schedule%20of%20Charges%20July%20-%20Dec%202026%20(conventional).pdf",
    "checked": "2026-12-30"
  },
  "bank-alfalah-bank-alfalah-premier-visa-signature-credit-card": {
    "annualFee": null,
    "feeNote": "SOC Jul-Dec 2026 mein Premier ke liye alag rakam confirm nahi ho saki; aam Visa Signature credit Rs 30,000/saal hai",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://prodbaf.blob.core.windows.net/data/Schedule%20of%20Charges%20July%20-%20Dec%202026%20(conventional).pdf",
    "checked": "2026-12-30"
  },
  "bank-alfalah-bank-alfalah-premier-visa-signature-debit-card": {
    "annualFee": 0,
    "feeNote": "SOC Jul-Dec 2026: Premier customers ke liye; quarterly avg balance criteria na ho to Rs 5,750/quarter + FED/sales tax (aam Visa Signature debit Rs 23,000/saal hai)",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://prodbaf.blob.core.windows.net/data/Schedule%20of%20Charges%20July%20-%20Dec%202026%20(conventional).pdf",
    "checked": "2026-12-30"
  },
  "bank-alfalah-bank-alfalah-visa-signature-credit-card": {
    "annualFee": 30000,
    "feeNote": "SOC Jul-Dec 2026, FED/sales tax alag; spend criteria par reduced fee Rs 5,000",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://prodbaf.blob.core.windows.net/data/Schedule%20of%20Charges%20July%20-%20Dec%202026%20(conventional).pdf",
    "checked": "2026-12-30"
  },
  "bank-alfalah-bank-alfalah-visa-signature-debit-card": {
    "annualFee": 23000,
    "feeNote": "SOC Jul-Dec 2026: issuance/annual Rs 23,000, FED/sales tax alag",
    "joiningFee": 23000,
    "eligibility": null,
    "sourceUrl": "https://prodbaf.blob.core.windows.net/data/Schedule%20of%20Charges%20July%20-%20Dec%202026%20(conventional).pdf",
    "checked": "2026-12-30"
  },
  "bank-makramah-bank-makramah-gold-debit-card": {
    "annualFee": 3600,
    "feeNote": "Official KFS Jul-Dec 2026: UnionPay Gold Rs 3,600/saal; charges tax ke baghair",
    "joiningFee": 3600,
    "eligibility": null,
    "sourceUrl": "https://www.bankmakramah.com/wp-content/uploads/2026/07/Con-KFS-CURRENT-JUL-TILL-DEC-2026.pdf",
    "checked": "2026-12-30"
  },
  "bank-makramah-bank-makramah-unionpay-gold-debit-card": {
    "annualFee": 3600,
    "feeNote": "Official KFS Jul-Dec 2026: UnionPay Gold Rs 3,600/saal; charges tax ke baghair",
    "joiningFee": 3600,
    "eligibility": null,
    "sourceUrl": "https://www.bankmakramah.com/wp-content/uploads/2026/07/Con-KFS-CURRENT-JUL-TILL-DEC-2026.pdf",
    "checked": "2026-12-30"
  },
  "bank-of-punjab-mastercard-platinum-credit-card": {
    "annualFee": 12500,
    "feeNote": "Official product page (charges 1 Jul 2026 se) Rs 12,500; official FAQ par Rs 15,625 bhi likha hai — bank se confirm karein",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.bop.com.pk/view.aspx?id=3373",
    "checked": "2026-12-30"
  },
  "bank-of-punjab-mastercard-world-credit-card": {
    "annualFee": 25000,
    "feeNote": "Official page: 12 mahine mein Rs 20 lakh kharch par annual fee waiver; issuance fee 3 mahine mein Rs 5 lakh kharch par reversal (rakam page par nahi)",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.bop.com.pk/view.aspx?id=3373",
    "checked": "2026-12-30"
  },
  "bank-of-punjab-mastercard-world-debit-card": {
    "annualFee": null,
    "feeNote": "Official current SOC se rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.bop.com.pk/view.aspx?id=3373",
    "checked": "2026-12-30"
  },
  "bank-of-punjab-paypak-debit-card": {
    "annualFee": null,
    "feeNote": "Official current SOC se rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.bop.com.pk/view.aspx?id=3373",
    "checked": "2026-12-30"
  },
  "bankislami-bankislami-mastercard-titanium": {
    "annualFee": null,
    "feeNote": "Official card page fee latest SOC ke mutabiq kehti hai; SOC PDF se rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://bankislami.com.pk/titanium-debit-mastercard/",
    "checked": "2026-12-30"
  },
  "bankislami-bankislami-paypak-standard-debit-card": {
    "annualFee": null,
    "feeNote": "Official card page fee latest SOC ke mutabiq kehti hai; SOC PDF se rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://bankislami.com.pk/paypak-debit-card/",
    "checked": "2026-12-30"
  },
  "dubai-islamic-bank-dib-visa-infinite-debit-card": {
    "annualFee": 0,
    "feeNote": "Official page: primary card annual fee FOC (muft); updated SOC se confirm karein",
    "joiningFee": 0,
    "eligibility": null,
    "sourceUrl": "https://www.dibpak.com/index.php/infinite-debit-card/",
    "checked": "2026-12-30"
  },
  "easypaisa-easy-paisa-debitcard": {
    "annualFee": 0,
    "feeNote": "Official page: annual fee nahi; sirf card order par one-time nominal fee (physical card ki rakam page par nahi; online card issuance Rs 500)",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://easypaisa.com.pk/easypaisa-debit-card/",
    "checked": "2026-12-30"
  },
  "easypaisa-easypaisa-visa-card-gold": {
    "annualFee": 0,
    "feeNote": "Official page: annual fee nahi; sirf card order par one-time nominal fee (physical card ki rakam page par nahi; online card issuance Rs 500)",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://easypaisa.com.pk/easypaisa-debit-card/",
    "checked": "2026-12-30"
  },
  "faysal-bank-amal-mastercard-gold-debit-card": {
    "annualFee": 3300,
    "feeNote": "Official KFS: Amal Gold Rs 3,300/saal (issuance Rs 3,100)",
    "joiningFee": 3100,
    "eligibility": null,
    "sourceUrl": "https://www.faysalbank.com/assets/kfs/Amal-Women-Asaan-Current-Account.pdf?v1.2",
    "checked": "2026-12-30"
  },
  "faysal-bank-amal-mastercard-platinum-debit-card": {
    "annualFee": 7000,
    "feeNote": "Official KFS: Amal Platinum Rs 7,000/saal (issuance Rs 6,800)",
    "joiningFee": 6800,
    "eligibility": null,
    "sourceUrl": "https://www.faysalbank.com/assets/kfs/Amal-Women-Asaan-Current-Account.pdf?v1.2",
    "checked": "2026-12-30"
  },
  "faysal-bank-faysal-islami-co-badged-mastercard-paypak-debit-card": {
    "annualFee": 2300,
    "feeNote": "Official KFS: Mastercard PayPak CoBadge Rs 2,300/saal",
    "joiningFee": 2300,
    "eligibility": null,
    "sourceUrl": "https://www.faysalbank.com/assets/kfs/Amal-Women-Asaan-Current-Account.pdf?v1.2",
    "checked": "2026-12-30"
  },
  "faysal-bank-faysal-islami-noor-world-card": {
    "annualFee": 26000,
    "feeNote": "Official page: Rs 26,000/saal; excise/stamp duty, tax aur FED alag; reduced-fee shart page par hai",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.faysalbank.com/priority/priority-faysal-islami-noor-cards/",
    "checked": "2026-12-30"
  },
  "faysal-bank-faysal-islami-priority-platinum-debit-card": {
    "annualFee": 0,
    "feeNote": "Official KFS: Priority criteria ho to fee nahi; criteria na ho to Rs 7,000 fee aur card downgrade",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.faysalbank.com/assets/kfs/Amal-Women-Asaan-Current-Account.pdf?v1.2",
    "checked": "2026-12-30"
  },
  "faysal-bank-faysal-islami-priority-world-debit-card": {
    "annualFee": 0,
    "feeNote": "Official KFS: Priority criteria ho to fee nahi; criteria na ho to fee lagti hai aur card downgrade (rakam KFS mein N/A)",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.faysalbank.com/assets/kfs/Amal-Women-Asaan-Current-Account.pdf?v1.2",
    "checked": "2026-12-30"
  },
  "habibmetro-visa-classic-debit-card": {
    "annualFee": null,
    "feeNote": "Official website/SOC se rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": null,
    "checked": "2026-12-30"
  },
  "habibmetro-visa-platinum-debit-card": {
    "annualFee": null,
    "feeNote": "Official website/SOC se rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": null,
    "checked": "2026-12-30"
  },
  "habibmetro-visa-signature-business-card": {
    "annualFee": null,
    "feeNote": "Official website/SOC se rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": null,
    "checked": "2026-12-30"
  },
  "hbl-hbl-unionpay-classic": {
    "annualFee": null,
    "feeNote": "Official current SOC/page se rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.hbl.com/assets/downloads/Key_Fact_Sheet_CC.pdf",
    "checked": "2026-12-30"
  },
  "hbl-hbl-visa-infinite-creditcard": {
    "annualFee": null,
    "feeNote": "Official current SOC/page se rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.hbl.com/assets/downloads/Key_Fact_Sheet_CC.pdf",
    "checked": "2026-12-30"
  },
  "hbl-hbl-world-business-debitcard": {
    "annualFee": null,
    "feeNote": "Official current SOC/page se rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.hbl.com/assets/downloads/Key_Fact_Sheet_CC.pdf",
    "checked": "2026-12-30"
  },
  "hbl-islamic-konnect-debit-card": {
    "annualFee": null,
    "feeNote": "Official current SOC/page se rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.hbl.com/assets/downloads/Key_Fact_Sheet_CC.pdf",
    "checked": "2026-12-30"
  },
  "jazzcash-jazzcash-women-debit-card": {
    "annualFee": 99,
    "feeNote": "Official SOC Q3 2026 (1 Jul-30 Sep 2026): Women Card annual fee Rs 99; Q4 SOC ki rakam confirm nahi ho saki",
    "joiningFee": 999,
    "eligibility": null,
    "sourceUrl": "https://www.jazzcash.com.pk/assets/documents/SOC-Q3-2026-Final.pdf",
    "checked": "2026-12-30"
  },
  "js-bank-mastercard-world-debit-card": {
    "annualFee": 17000,
    "feeNote": "SOC Jul-Dec 2026: annual fee Rs 17,000",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.jsbl.com/wp-content/uploads/2026/05/Schedule-of-Charges-July-to-December-2026-English.pdf",
    "checked": "2026-12-30"
  },
  "js-bank-private-banking-visa-signature-credit-card": {
    "annualFee": 20000,
    "feeNote": "SOC Jul-Dec 2026: Rs 20,000 + FED; activation ke 1 mahine mein Rs 1.5 lakh kharch par fee Rs 7,700",
    "joiningFee": 0,
    "eligibility": null,
    "sourceUrl": "https://www.jsbl.com/wp-content/uploads/2026/05/Schedule-of-Charges-July-to-December-2026-English.pdf",
    "checked": "2026-12-30"
  },
  "js-bank-visa-infinite-credit-card": {
    "annualFee": null,
    "feeNote": "Official SOC/KFS mein is card ki fee listed confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.jsbl.com/wp-content/uploads/2026/05/Schedule-of-Charges-July-to-December-2026-English.pdf",
    "checked": "2026-12-30"
  },
  "js-bank-visa-platinum-credit-card": {
    "annualFee": 15000,
    "feeNote": "SOC Jul-Dec 2026/KFS; activation ke 1 mahine mein Rs 1 lakh kharch par fee Rs 3,100",
    "joiningFee": 0,
    "eligibility": null,
    "sourceUrl": "https://www.jsbl.com/wp-content/uploads/2026/09/JS-Bank-Credit-Card-KFS-Bilingual.pdf",
    "checked": "2026-12-30"
  },
  "js-bank-visa-signature-debit-card": {
    "annualFee": null,
    "feeNote": "Official SOC/KFS mein is card ki fee listed confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.jsbl.com/wp-content/uploads/2026/05/Schedule-of-Charges-July-to-December-2026-English.pdf",
    "checked": "2026-12-30"
  },
  "mcb-islamic-mcb-islamic-unionpay-platinum-debit-card": {
    "annualFee": 12000,
    "feeNote": "Official page: annual/issuance Rs 12,000 + FED; Prime account mein balance criteria par renewal muft ho sakti hai",
    "joiningFee": 12000,
    "eligibility": "Prime: monthly avg deposit Rs 30 lakh (fee waiver ke liye)",
    "sourceUrl": "https://www.mcbislamicbank.com/personal/digital-banking/debit-cards/unionpay-cards/",
    "checked": "2026-12-30"
  },
  "mcb-islamic-mcb-islamic-unionpay-qadar-gold-debit-card": {
    "annualFee": 4300,
    "feeNote": "Official page: annual/issuance Rs 4,300 + FED",
    "joiningFee": 4300,
    "eligibility": null,
    "sourceUrl": "https://www.mcbislamicbank.com/personal/digital-banking/debit-cards/unionpay-cards/",
    "checked": "2026-12-30"
  },
  "mcb-islamic-mcb-islamic-visa-platinum-debit-card": {
    "annualFee": null,
    "feeNote": "Official compare table: Rs 6,000 + FED per quarter (saalana nahi); Prime account mein Rs 30 lakh avg balance par quarterly fee muft",
    "joiningFee": null,
    "eligibility": "Card issuance ke liye account balance kam az kam Rs 30 lakh (Prime page)",
    "sourceUrl": "https://www.mcbislamicbank.com/personal/products/prime-account/",
    "checked": "2026-12-30"
  },
  "mcb-mcb-visa-signature-debit-card": {
    "annualFee": null,
    "feeNote": "Official KFS SOC Jul-Dec 2026: saalana fee nahi, Rs 12,000 per quarter; quarterly avg total deposits Rs 50 lakh ya current account avg Rs 20 lakh ho to waiver",
    "joiningFee": 0,
    "eligibility": "Fee waiver: quarterly avg deposits Rs 50 lakh ya current avg balance Rs 20 lakh",
    "sourceUrl": "https://www.mcb.com.pk/assets/documents/K13-ONE-ENG-30-06-26.pdf",
    "checked": "2026-12-30"
  },
  "mcb-visa-fun-club-debit-card": {
    "annualFee": null,
    "feeNote": "Official KFS/SOC se rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.mcb.com.pk/assets/documents/K13-ONE-ENG-30-06-26.pdf",
    "checked": "2026-12-30"
  },
  "mcb-visa-gold-debit-card": {
    "annualFee": 4500,
    "feeNote": "Official KFS SOC Jul-Dec 2026: annual Rs 4,500",
    "joiningFee": 0,
    "eligibility": null,
    "sourceUrl": "https://www.mcb.com.pk/assets/documents/K13-ONE-ENG-30-06-26.pdf",
    "checked": "2026-12-30"
  },
  "mcb-visa-platinum-credit-card": {
    "annualFee": null,
    "feeNote": "Official KFS/SOC se rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.mcb.com.pk/assets/documents/K13-ONE-ENG-30-06-26.pdf",
    "checked": "2026-12-30"
  },
  "mcb-visa-signature-debit-card": {
    "annualFee": null,
    "feeNote": "Official KFS SOC Jul-Dec 2026: saalana fee nahi, Rs 12,000 per quarter; quarterly avg total deposits Rs 50 lakh ya current account avg Rs 20 lakh ho to waiver",
    "joiningFee": 0,
    "eligibility": "Fee waiver: quarterly avg deposits Rs 50 lakh ya current avg balance Rs 20 lakh",
    "sourceUrl": "https://www.mcb.com.pk/assets/documents/K13-ONE-ENG-30-06-26.pdf",
    "checked": "2026-12-30"
  },
  "mcb-visa-silver-debit-card": {
    "annualFee": 3300,
    "feeNote": "Official KFS SOC Jul-Dec 2026: annual Rs 3,300",
    "joiningFee": 0,
    "eligibility": null,
    "sourceUrl": "https://www.mcb.com.pk/assets/documents/K13-ONE-ENG-30-06-26.pdf",
    "checked": "2026-12-30"
  },
  "meezan-bank-mastercard-world-debit-card": {
    "annualFee": null,
    "feeNote": "Official page: annual charges SOC ke mutabiq; eligible Premium customers ke liye muft",
    "joiningFee": null,
    "eligibility": "Premium: bank accounts Rs 50 lakh+, ya TDC Rs 70 lakh+, ya dono mila kar Rs 70 lakh+",
    "sourceUrl": "https://www.meezanbank.com/world-debit-card/",
    "checked": "2026-12-30"
  },
  "meezan-bank-visa-charge-card": {
    "annualFee": null,
    "feeNote": "Official page charges SOC ke mutabiq kehti hai; SOC PDF se rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.meezanbank.com/visa-debit-card/",
    "checked": "2026-12-30"
  },
  "meezan-bank-visa-infinite-debit-card": {
    "annualFee": null,
    "feeNote": "Official page: annual charges SOC ke mutabiq; eligible Premium customers ke liye muft",
    "joiningFee": null,
    "eligibility": "Premium: bank accounts Rs 1.5 crore+, ya TDC Rs 2 crore+, ya dono mila kar Rs 2 crore+",
    "sourceUrl": "https://www.meezanbank.com/visa-infinite-debit-card/",
    "checked": "2026-12-30"
  },
  "meezan-bank-visa-women-first-debit-card": {
    "annualFee": null,
    "feeNote": "Official page charges SOC ke mutabiq kehti hai; SOC PDF se rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.meezanbank.com/visa-debit-card/",
    "checked": "2026-12-30"
  },
  "nayapay-paypak-debit-card": {
    "annualFee": null,
    "feeNote": "Official help page par PayPak card ki current fee confirm nahi ho saki (Visa debit par annual fee na honay ki purani maloomat hai)",
    "joiningFee": null,
    "eligibility": "Pakistani shehri, umar 18 saal se zyada",
    "sourceUrl": "https://help.nayapay.com/article/67-what-fees-do-you-charge",
    "checked": "2026-12-30"
  },
  "nbp-paypak-edge-co-badge-debit-card": {
    "annualFee": null,
    "feeNote": "Official SOC se PayPak Edge ki rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://nbp.com.pk/islamic/soc/Schedule-of-Charges-%20English-from-July-Dec-2026.pdf",
    "checked": "2026-12-30"
  },
  "nbp-unionpay-classic-debit-card": {
    "annualFee": 2500,
    "feeNote": "Official Islamic SOC SOC Jul-Dec 2026: UPI Classic annual fee (upfront) Rs 2,500",
    "joiningFee": 600,
    "eligibility": null,
    "sourceUrl": "https://nbp.com.pk/islamic/soc/Schedule-of-Charges-%20English-from-July-Dec-2026.pdf",
    "checked": "2026-12-30"
  },
  "sadapay-sadapay-business-mastercard": {
    "annualFee": 0,
    "feeNote": "Official SadaBiz SOC: annual charges muft; Mastercard issuance one-time Rs 895",
    "joiningFee": 895,
    "eligibility": null,
    "sourceUrl": "https://sadapay.pk/biz-schedule-charges",
    "checked": "2026-12-30"
  },
  "sadapay-sadapay-card": {
    "annualFee": 0,
    "feeNote": "Official SOC Jul-Dec 2026: annual charges muft; Mastercard physical card issuance one-time Rs 1,724 (FED alag, jahan likha ho)",
    "joiningFee": 1724,
    "eligibility": null,
    "sourceUrl": "https://sadapay.pk/soc",
    "checked": "2026-12-30"
  },
  "sadapay-sadapay-mastercard": {
    "annualFee": 0,
    "feeNote": "Official SOC Jul-Dec 2026: annual charges muft; Mastercard physical card issuance one-time Rs 1,724 (FED alag, jahan likha ho)",
    "joiningFee": 1724,
    "eligibility": null,
    "sourceUrl": "https://sadapay.pk/soc",
    "checked": "2026-12-30"
  },
  "sadapay-sadapay-personal-card": {
    "annualFee": 0,
    "feeNote": "Official SOC Jul-Dec 2026: annual charges muft; Mastercard physical card issuance one-time Rs 1,724 (FED alag, jahan likha ho)",
    "joiningFee": 1724,
    "eligibility": null,
    "sourceUrl": "https://sadapay.pk/soc",
    "checked": "2026-12-30"
  },
  "sindh-bank-sindh-bank-platinum-card": {
    "annualFee": 3400,
    "feeNote": "Official KFS Jan-Jun 2026: Visa Platinum Rs 3,400; Jul-Dec 2026 ki rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.sindhbank.com.pk/wp-content/uploads/2026/04/Saadat-Islamic-KFS-Current-Jan-26-to-June-26.pdf",
    "checked": "2026-12-30"
  },
  "soneri-bank-soneri-paypak-card": {
    "annualFee": 3000,
    "feeNote": "SOC Jul-Dec 2026, FED/sales tax alag: PayPak issuance/annual Rs 3,000",
    "joiningFee": 3000,
    "eligibility": null,
    "sourceUrl": "https://soneri-bank.nyc3.cdn.digitaloceanspaces.com/wp-content/uploads/2026/05/29135907/SBL-Conventional-SOC-July-to-Dec-2026-Final.pdf",
    "checked": "2026-12-30"
  },
  "soneri-bank-soneri-platinum-debit-card": {
    "annualFee": 10000,
    "feeNote": "SOC Jul-Dec 2026, FED/sales tax alag: Platinum Visa/Mastercard issuance/annual Rs 10,000",
    "joiningFee": 10000,
    "eligibility": null,
    "sourceUrl": "https://soneri-bank.nyc3.cdn.digitaloceanspaces.com/wp-content/uploads/2026/05/29135907/SBL-Conventional-SOC-July-to-Dec-2026-Final.pdf",
    "checked": "2026-12-30"
  },
  "soneri-bank-soneri-platinum-mastercard": {
    "annualFee": 10000,
    "feeNote": "SOC Jul-Dec 2026, FED/sales tax alag: Platinum Visa/Mastercard issuance/annual Rs 10,000",
    "joiningFee": 10000,
    "eligibility": null,
    "sourceUrl": "https://soneri-bank.nyc3.cdn.digitaloceanspaces.com/wp-content/uploads/2026/05/29135907/SBL-Conventional-SOC-July-to-Dec-2026-Final.pdf",
    "checked": "2026-12-30"
  },
  "soneri-bank-soneri-platinum-mastercard-debit-card": {
    "annualFee": 10000,
    "feeNote": "SOC Jul-Dec 2026, FED/sales tax alag: Platinum Visa/Mastercard issuance/annual Rs 10,000",
    "joiningFee": 10000,
    "eligibility": null,
    "sourceUrl": "https://soneri-bank.nyc3.cdn.digitaloceanspaces.com/wp-content/uploads/2026/05/29135907/SBL-Conventional-SOC-July-to-Dec-2026-Final.pdf",
    "checked": "2026-12-30"
  },
  "soneri-bank-soneri-visa-debit-card": {
    "annualFee": null,
    "feeNote": "SOC Jul-Dec 2026: tier ke mutabiq Standard Rs 4,000, Gold Rs 5,000, Platinum Rs 10,000, Signature Rs 20,000 (FED/sales tax alag) — generic entry par ek fee assign nahi ki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://soneri-bank.nyc3.cdn.digitaloceanspaces.com/wp-content/uploads/2026/05/29135907/SBL-Conventional-SOC-July-to-Dec-2026-Final.pdf",
    "checked": "2026-12-30"
  },
  "soneri-bank-soneri-visa-signature-debit-card": {
    "annualFee": 20000,
    "feeNote": "SOC Jul-Dec 2026, FED/sales tax alag: Signature Visa issuance/annual Rs 20,000",
    "joiningFee": 20000,
    "eligibility": null,
    "sourceUrl": "https://soneri-bank.nyc3.cdn.digitaloceanspaces.com/wp-content/uploads/2026/05/29135907/SBL-Conventional-SOC-July-to-Dec-2026-Final.pdf",
    "checked": "2026-12-30"
  },
  "standard-chartered-mastercard-titanium-credit-card": {
    "annualFee": 14500,
    "feeNote": "SOC Jul-Dec 2026 summary of changes; joining fee nahi; pehle saal annual fee waiver promo 31 Dec 2026 tak (summary box)",
    "joiningFee": 0,
    "eligibility": null,
    "sourceUrl": "https://av.sc.com/pk/content/docs/pk-soc-summary-of-changes-h2-2026.pdf",
    "checked": "2026-12-30"
  },
  "standard-chartered-saadiq-mastercard-platinum-credit-card": {
    "annualFee": 20000,
    "feeNote": "SOC Jul-Dec 2026 summary of changes (Ujrah/Murabaha dono Rs 20,000)",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://av.sc.com/pk/content/docs/pk-soc-summary-of-changes-h2-2026.pdf",
    "checked": "2026-12-30"
  },
  "ubl-mastercard-signature-debit-card": {
    "annualFee": null,
    "feeNote": "Official current SOC/page se rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://ubldigital.com/Loans/Cards-Products/UBL-debit-Card",
    "checked": "2026-12-30"
  },
  "ubl-ubl-visa-classic-credit-card": {
    "annualFee": 6000,
    "feeNote": "Joining/annual issuance muft; 60 din mein Rs 50,000 kharch par annual fee reversal (FED reversal nahi hota)",
    "joiningFee": 0,
    "eligibility": null,
    "sourceUrl": "https://www.ubldigital.com/Loans/Cards-Products/UBL-Credit-Card/UBL-Credit-Card-Product/Criteria-for-Annual-Fee-Reversal",
    "checked": "2026-12-30"
  },
  "ubl-ubl-visa-gold-credit-card": {
    "annualFee": 12000,
    "feeNote": "Joining/annual issuance muft; 60 din mein Rs 1 lakh kharch par annual fee reversal (FED reversal nahi hota)",
    "joiningFee": 0,
    "eligibility": null,
    "sourceUrl": "https://www.ubldigital.com/Loans/Cards-Products/UBL-Credit-Card/UBL-Credit-Card-Product/Criteria-for-Annual-Fee-Reversal",
    "checked": "2026-12-30"
  },
  "ubl-ubl-visa-infinite-debit-card": {
    "annualFee": null,
    "feeNote": "Official current SOC/page se rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://ubldigital.com/Loans/Cards-Products/UBL-debit-Card",
    "checked": "2026-12-30"
  },
  "ubl-ubl-visa-platinum-credit-card": {
    "annualFee": 22000,
    "feeNote": "Official reversal page aur ex-Silkbank page par Rs 22,000; ek official summary snippet mein Rs 20,000 bhi aya — bank se confirm karein. 60 din mein Rs 3 lakh kharch par reversal",
    "joiningFee": 0,
    "eligibility": null,
    "sourceUrl": "https://www.ubldigital.com/Loans/Cards-Products/UBL-Credit-Card/UBL-Credit-Card-Product/Criteria-for-Annual-Fee-Reversal",
    "checked": "2026-12-30"
  },
  "ubl-ubl-visa-premium-plus-debit-card": {
    "annualFee": null,
    "feeNote": "Official current SOC/page se rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://ubldigital.com/Loans/Cards-Products/UBL-debit-Card",
    "checked": "2026-12-30"
  },
  "allied-bank-visa-infinite-debit-card": {
    "annualFee": 0,
    "feeNote": "SOC Jul-Dec 2026 (Islamic SOC); annual fee muft, lekin monthly avg balance Rs 50 lakh na ho to Rs 8,000/mahina; 3 mahine lagatar na ho to card block",
    "joiningFee": 0,
    "eligibility": "Monthly avg balance Rs 50 lakh (saving/current, Islamic SOC)",
    "sourceUrl": "https://www.abl.com/wp-content/uploads/2026/05/SOC-Jul-Dec-2026-Islamic-Banking.pdf",
    "checked": "2026-12-30"
  },
  "allied-bank-visa-premium-debit-card": {
    "annualFee": 19500,
    "feeNote": "SOC Jul-Dec 2026 (Islamic SOC); + FED; saving account monthly avg balance Rs 20 lakh na ho to Rs 3,000/mahina extra",
    "joiningFee": 19500,
    "eligibility": "Saving account mein monthly avg balance Rs 20 lakh (Islamic SOC)",
    "sourceUrl": "https://www.abl.com/wp-content/uploads/2026/05/SOC-Jul-Dec-2026-Islamic-Banking.pdf",
    "checked": "2026-12-30"
  },
  "askari-bank-askari-gold-credit-card": {
    "annualFee": 12000,
    "feeNote": "SOC Jul-Dec 2026; issuance/renewal ke 2 mahine mein limit ka 50% istemal ho to 50% fee waiver",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://askaribank.com/gallery/Adendum-Schedule-of-Bank-Charges-H2-Effective-July-01-2026.pdf",
    "checked": "2026-12-30"
  },
  "askari-bank-askari-platinum-mastercard-credit-card": {
    "annualFee": 20500,
    "feeNote": "SOC Jul-Dec 2026; issuance/renewal ke 2 mahine mein limit ka 50% istemal ho to 50% fee waiver",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://askaribank.com/gallery/Adendum-Schedule-of-Bank-Charges-H2-Effective-July-01-2026.pdf",
    "checked": "2026-12-30"
  },
  "askari-bank-askari-visa-platinum-debit-card": {
    "annualFee": 8000,
    "feeNote": "Official KFS Jul 2026: issuance/annual/replacement Rs 8,000",
    "joiningFee": 8000,
    "eligibility": null,
    "sourceUrl": "https://askaribank.com/gallery/AKBL_KFS_July_01_2026_updated.pdf",
    "checked": "2026-12-30"
  },
  "askari-bank-askari-world-credit-card": {
    "annualFee": 25000,
    "feeNote": "SOC Jul-Dec 2026; annual fee waiver nahi",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://askaribank.com/gallery/Adendum-Schedule-of-Bank-Charges-H2-Effective-July-01-2026.pdf",
    "checked": "2026-12-30"
  },
  "bank-alfalah-bank-alfalah-american-express-gold-credit-card": {
    "annualFee": 13500,
    "feeNote": "SOC Jul-Dec 2026, FED/sales tax alag",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://prodbaf.blob.core.windows.net/data/Schedule%20of%20Charges%20July%20-%20Dec%202026%20(conventional).pdf",
    "checked": "2026-12-30"
  },
  "bank-alfalah-bank-alfalah-premier-visa-infinite-cards": {
    "annualFee": 0,
    "feeNote": "SOC Jul-Dec 2026: Alfalah Infinite customers ke tamam cards muft likha hai; eligibility criteria SOC se confirm karein",
    "joiningFee": 0,
    "eligibility": null,
    "sourceUrl": "https://prodbaf.blob.core.windows.net/data/Schedule%20of%20Charges%20July%20-%20Dec%202026%20(conventional).pdf",
    "checked": "2026-12-30"
  },
  "bank-of-punjab-mastercard-gold-debit-card": {
    "annualFee": null,
    "feeNote": "Official current SOC se rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.bop.com.pk/view.aspx?id=3373",
    "checked": "2026-12-30"
  },
  "bank-of-punjab-mastercard-taqwa-world-islamic-debit-card": {
    "annualFee": null,
    "feeNote": "Official current SOC se rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.bop.com.pk/view.aspx?id=3373",
    "checked": "2026-12-30"
  },
  "habibmetro-visa-gold-debit-card": {
    "annualFee": null,
    "feeNote": "Official website/SOC se rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": null,
    "checked": "2026-12-30"
  },
  "hbl-hbl-classic-business-debitcard": {
    "annualFee": null,
    "feeNote": "Official current SOC/page se rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.hbl.com/assets/downloads/Key_Fact_Sheet_CC.pdf",
    "checked": "2026-12-30"
  },
  "hbl-hbl-platinum-creditcard": {
    "annualFee": 22000,
    "feeNote": "SOC Jul-Dec 2026 KFS; FED qanoon ke mutabiq alag; fee wali statement ke 60 din mein Rs 5 lakh kharch par reversal",
    "joiningFee": 0,
    "eligibility": null,
    "sourceUrl": "https://www.hbl.com/assets/downloads/Key_Fact_Sheet_CC.pdf",
    "checked": "2026-12-30"
  },
  "hbl-hbl-world-elite-debitcard": {
    "annualFee": null,
    "feeNote": "Official current SOC/page se rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.hbl.com/assets/downloads/Key_Fact_Sheet_CC.pdf",
    "checked": "2026-12-30"
  },
  "js-bank-visa-platinum-debit-card": {
    "annualFee": 7000,
    "feeNote": "SOC Jul-Dec 2026: annual fee Rs 7,000",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.jsbl.com/wp-content/uploads/2026/05/Schedule-of-Charges-July-to-December-2026-English.pdf",
    "checked": "2026-12-30"
  },
  "mcb-islamic-paypak-classic-debit-card": {
    "annualFee": 2200,
    "feeNote": "Official debit card page: annual/issuance Rs 2,200 + FED (page par period nahi likha)",
    "joiningFee": 2200,
    "eligibility": null,
    "sourceUrl": "https://www.mcbislamicbank.com/personal/digital-banking/mib-debit-card/",
    "checked": "2026-12-30"
  },
  "mcb-mcb-visa-platinum-credit-card": {
    "annualFee": null,
    "feeNote": "Official KFS/SOC se rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.mcb.com.pk/assets/documents/K13-ONE-ENG-30-06-26.pdf",
    "checked": "2026-12-30"
  },
  "mcb-mcb-visa-platinum-debit-card-mcb-visa-platinum-credit-card": {
    "annualFee": null,
    "feeNote": "Combined entry: Visa Platinum debit annual Rs 14,000 (official KFS SOC Jul-Dec 2026); credit card ki fee official confirm nahi — ek fee assign nahi ki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.mcb.com.pk/assets/documents/K13-ONE-ENG-30-06-26.pdf",
    "checked": "2026-12-30"
  },
  "meezan-bank-meezan-mastercard-world-debit-card": {
    "annualFee": null,
    "feeNote": "Official page: annual charges SOC ke mutabiq; eligible Premium customers ke liye muft",
    "joiningFee": null,
    "eligibility": "Premium: bank accounts Rs 50 lakh+, ya TDC Rs 70 lakh+, ya dono mila kar Rs 70 lakh+",
    "sourceUrl": "https://www.meezanbank.com/world-debit-card/",
    "checked": "2026-12-30"
  },
  "soneri-bank-paypak-debit-card": {
    "annualFee": 3000,
    "feeNote": "SOC Jul-Dec 2026, FED/sales tax alag: PayPak issuance/annual Rs 3,000",
    "joiningFee": 3000,
    "eligibility": null,
    "sourceUrl": "https://soneri-bank.nyc3.cdn.digitaloceanspaces.com/wp-content/uploads/2026/05/29135907/SBL-Conventional-SOC-July-to-Dec-2026-Final.pdf",
    "checked": "2026-12-30"
  },
  "soneri-bank-soneri-paypak-debit-card": {
    "annualFee": 3000,
    "feeNote": "SOC Jul-Dec 2026, FED/sales tax alag: PayPak issuance/annual Rs 3,000",
    "joiningFee": 3000,
    "eligibility": null,
    "sourceUrl": "https://soneri-bank.nyc3.cdn.digitaloceanspaces.com/wp-content/uploads/2026/05/29135907/SBL-Conventional-SOC-July-to-Dec-2026-Final.pdf",
    "checked": "2026-12-30"
  },
  "standard-chartered-mastercard-world-credit-card": {
    "annualFee": 26000,
    "feeNote": "Official summary box; joining fee nahi; pehle saal annual fee waiver promo 31 Dec 2026 tak; Priority clients ke liye status rehnay tak waiver",
    "joiningFee": 0,
    "eligibility": null,
    "sourceUrl": "https://av.sc.com/pk/content/docs/CCPL_MID.pdf",
    "checked": "2026-12-30"
  },
  "ubl-ubl-visa-infinite-debit-card-ubl-mastercard-signature-debit-card": {
    "annualFee": null,
    "feeNote": "Combined entry; dono debit cards ki official rakam confirm nahi ho saki — ek fee assign nahi ki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://ubldigital.com/Loans/Cards-Products/UBL-debit-Card",
    "checked": "2026-12-30"
  },
  "ubl-ubl-visa-infinite-debit-card-ubl-mastercard-signature-debit-card-ubl-visa-platinum-credit-card": {
    "annualFee": null,
    "feeNote": "Combined entry: Visa Platinum credit Rs 22,000 (official reversal page; ek snippet mein Rs 20,000); debit cards ki rakam confirm nahi — ek fee assign nahi ki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.ubldigital.com/Loans/Cards-Products/UBL-Credit-Card/UBL-Credit-Card-Product/Criteria-for-Annual-Fee-Reversal",
    "checked": "2026-12-30"
  },
  "faysal-bank-faysal-islami-noor-platinum-card": {
    "annualFee": 19000,
    "feeNote": "Official page: Rs 19,000/saal; excise/stamp duty, tax aur FED alag; reduced-fee shart page par hai",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.faysalbank.com/priority/priority-faysal-islami-noor-cards/",
    "checked": "2026-12-30"
  },
  "hbl-hbl-debitcard": {
    "annualFee": null,
    "feeNote": "Official current SOC/page se rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.hbl.com/assets/downloads/Key_Fact_Sheet_CC.pdf",
    "checked": "2026-12-30"
  },
  "js-bank-visa-classic-credit-card": {
    "annualFee": 5000,
    "feeNote": "SOC Jul-Dec 2026/KFS; activation ke 1 mahine mein Rs 25,000 kharch par fee Rs 1,200",
    "joiningFee": 0,
    "eligibility": null,
    "sourceUrl": "https://www.jsbl.com/wp-content/uploads/2026/09/JS-Bank-Credit-Card-KFS-Bilingual.pdf",
    "checked": "2026-12-30"
  },
  "js-bank-visa-gold-debit-card": {
    "annualFee": 2500,
    "feeNote": "SOC Jul-Dec 2026: annual fee Rs 2,500",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://www.jsbl.com/wp-content/uploads/2026/05/Schedule-of-Charges-July-to-December-2026-English.pdf",
    "checked": "2026-12-30"
  },
  "bank-al-habib-al-habib-paypak-debit-card": {
    "annualFee": 2750,
    "feeNote": "SOC Jul-Dec 2026: PayPak annual/replacement Rs 2,750; kuch current accounts mein monthly avg balance Rs 25,000 ho to fee waiver",
    "joiningFee": 2750,
    "eligibility": null,
    "sourceUrl": "https://www.bankalhabib.com/files/download/reports/SOC-july-dec-2026-english.pdf",
    "checked": "2026-12-30"
  },
  "hbl-hbl-fuelsaver-creditcard": {
    "annualFee": null,
    "feeNote": "SOC Jul-Dec 2026 KFS: saalana fee nahi, mahina fee hai — Green Rs 350/mahina, Gold Rs 700/mahina; waiver nahi; FED alag",
    "joiningFee": 0,
    "eligibility": null,
    "sourceUrl": "https://www.hbl.com/assets/downloads/Key_Fact_Sheet_CC.pdf",
    "checked": "2026-12-30"
  },
  "bank-alfalah-visa-ultra-cashback-card": {
    "annualFee": 11000,
    "feeNote": "SOC Jul-Dec 2026, FED/sales tax alag",
    "joiningFee": 11000,
    "eligibility": null,
    "sourceUrl": "https://prodbaf.blob.core.windows.net/data/Schedule%20of%20Charges%20July%20-%20Dec%202026%20(conventional).pdf",
    "checked": "2026-12-30"
  },
  "dubai-islamic-bank-dib-visa-signature-debit-card": {
    "annualFee": 18000,
    "feeNote": "Official page: Rs 18,000 + FED; Rs 30 lakh CASA ya Rs 60 lakh total relationship par fee waiver",
    "joiningFee": null,
    "eligibility": "Wajaha priority: monthly avg Rs 30 lakh CASA ya Rs 60 lakh overall",
    "sourceUrl": "https://www.dibpak.com/index.php/signature-debit-card/",
    "checked": "2026-12-30"
  },
  "bankislami-bankislami-classic-debit-mastercard": {
    "annualFee": null,
    "feeNote": "Official card page fee latest SOC ke mutabiq kehti hai; SOC PDF se rakam confirm nahi ho saki",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://bankislami.com.pk/classic-debit-mastercard/",
    "checked": "2026-12-30"
  },
  "ubl-silkbank-visa-signature-credit-card": {
    "annualFee": null,
    "feeNote": "Official ex-Silkbank page par Signature ki rakam confirm nahi ho saki (Classic Rs 6,000, Gold Rs 12,000, Platinum Rs 22,000 wahan likhay hain)",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://ubldigital.com/Silkbank-To-UBL/Silkbank-Creditcards",
    "checked": "2026-12-30"
  },
  "soneri-bank-soneri-visa-infinite-credit-card": {
    "annualFee": 40000,
    "feeNote": "SOC Jul-Dec 2026, FED/sales tax alag; activation ke 2 mahine mein Rs 5 lakh kharch par reduced fee Rs 8,000",
    "joiningFee": null,
    "eligibility": null,
    "sourceUrl": "https://soneri-bank.nyc3.cdn.digitaloceanspaces.com/wp-content/uploads/2026/05/29135907/SBL-Conventional-SOC-July-to-Dec-2026-Final.pdf",
    "checked": "2026-12-30"
  },
  "bank-al-habib-gold-debit-card": {
    "annualFee": 4500,
    "feeNote": "SOC Jul-Dec 2026: Visa Gold issuance/annual/replacement primary Rs 4,500",
    "joiningFee": 4500,
    "eligibility": null,
    "sourceUrl": "https://www.bankalhabib.com/files/download/reports/SOC-july-dec-2026-english.pdf",
    "checked": "2026-12-30"
  },
  "standard-chartered-paypak-debit-card": {
    "annualFee": 2800,
    "feeNote": "SOC Jul-Dec 2026 summary of changes: annual/issuance fee Rs 2,800",
    "joiningFee": 2800,
    "eligibility": null,
    "sourceUrl": "https://av.sc.com/pk/content/docs/pk-soc-summary-of-changes-h2-2026.pdf",
    "checked": "2026-12-30"
  },
  "bank-of-punjab-khaas-platinum-mastercard-debit-card": {
    "annualFee": 0,
    "feeNote": "KHAAS customers ke liye muft (annual fee waiver); quarterly avg relationship balance Rs 20 lakh se kam ho to SOC ke mutabiq priority fee",
    "joiningFee": 0,
    "eligibility": "KHAAS/priority customer; quarterly avg relationship balance Rs 20 lakh",
    "sourceUrl": "https://www.bop.com.pk/BOP KHAAS Banking Introduction",
    "checked": "2026-12-30"
  },
  "js-bank-paypak-debit-card": {
    "annualFee": 1500,
    "feeNote": "SOC Jul-Dec 2026: annual fee Rs 1,500",
    "joiningFee": 1000,
    "eligibility": null,
    "sourceUrl": "https://www.jsbl.com/wp-content/uploads/2026/05/Schedule-of-Charges-July-to-December-2026-English.pdf",
    "checked": "2026-12-30"
  },
  "standard-chartered-mastercard-platinum-credit-card": {
    "annualFee": 20000,
    "feeNote": "SOC Jul-Dec 2026 summary of changes; joining fee nahi; pehle saal annual fee waiver promo 31 Dec 2026 tak; Priority waiver status tak",
    "joiningFee": 0,
    "eligibility": null,
    "sourceUrl": "https://av.sc.com/pk/content/docs/pk-soc-summary-of-changes-h2-2026.pdf",
    "checked": "2026-12-30"
  }
};

export function feeLabel(fee: CardFee | undefined): string {
  if (!fee || fee.annualFee === null) {
    return fee?.feeNote && /Rs|muft|mahina|quarter/i.test(fee.feeNote)
      ? `Saalana fee: Bank se confirm karein (${fee.feeNote})`
      : "Saalana fee: Bank se confirm karein";
  }
  const base =
    fee.annualFee === 0
      ? "Saalana fee: muft"
      : `Saalana fee: Rs. ${fee.annualFee.toLocaleString("en-PK")}`;
  return fee.feeNote ? `${base} (${fee.feeNote})` : base;
}

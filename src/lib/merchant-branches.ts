/* ------------------------------------------------------------------ */
/*  Merchant branch maloomat — sirf merchant ki OFFICIAL website /    */
/*  official locations page se (30 Dec 2026). Jahan official address  */
/*  ya timing nahi mili, wahan entry nahi hai — page par sirf map     */
/*  search link aur "timing merchant se confirm karein" note aata     */
/*  hai. Kuch invent nahi kiya gaya.                                  */
/* ------------------------------------------------------------------ */

export type MerchantBranch = {
  name: string;
  address: string;
  city: string;
  hours: string | null;
};

export type MerchantBranches = {
  branches: MerchantBranch[];
  sourceUrl: string;
  checked: string; // ISO date
  note?: string;
};

export const merchantBranches: Record<string, MerchantBranches> = {
  "sumo": {
    "branches": [
      {
        "name": "DHA Phase 3 Lahore",
        "address": "23, Z Sector Parking Area, Sector Z DHA Phase 3, Lahore",
        "city": "Lahore",
        "hours": "Sun-Sat: 1:00 PM - 12:00 AM"
      },
      {
        "name": "F-6 Islamabad",
        "address": "1 Agha Khan Road, F-6 Markaz, Islamabad 44220",
        "city": "Islamabad",
        "hours": null
      },
      {
        "name": "Gulberg Lahore",
        "address": "57-L, Block L Gulberg 2, Lahore 54000",
        "city": "Lahore",
        "hours": null
      },
      {
        "name": "Zamzama Karachi",
        "address": "Plot # 19-E, Street 7, Zamzama, Karachi 75500",
        "city": "Karachi",
        "hours": null
      }
    ],
    "sourceUrl": "https://sumo.pk/locations",
    "checked": "2026-12-30",
    "note": "Official page par aur branches bhi hain — yahan main branches dikhaye gaye hain."
  },
  "dvago": {
    "branches": [
      {
        "name": "Sahiwal",
        "address": "Kot Khadim Ali Shah, Habib Town, Kot Khadim Ali Shah, Sahiwal",
        "city": "Sahiwal",
        "hours": null
      },
      {
        "name": "Nazimabad Karachi",
        "address": "Shop No 4, Plot no 1, Raw No 2, Block no 3 Sub block no C, Nazimabad no 3, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Clifton Karachi",
        "address": "Clifton Center, opposite Mottas Super Market, Block 5 Clifton, Karachi 75600",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Garhi Shahu Lahore",
        "address": "82, Shop No. SE-6R, B/2 Allama Iqbal Rd, near Punjab Bank, Garhi Shahu, Lahore 54000",
        "city": "Lahore",
        "hours": null
      },
      {
        "name": "Gulgasht Colony Multan",
        "address": "Shop no 1, sector 397-C, Chungi num 6, opposite Gulgasht Colony, Multan 60700",
        "city": "Multan",
        "hours": null
      },
      {
        "name": "Latifabad Hyderabad",
        "address": "Shop # 02, Latifabad MaaJee Hospital, Auto Bhan Road, Hyderabad",
        "city": "Hyderabad",
        "hours": null
      }
    ],
    "sourceUrl": "https://www.dvago.pk/stores",
    "checked": "2026-12-30",
    "note": "Official page par aur branches bhi hain — yahan main branches dikhaye gaye hain. Official page par timing nahi di gayi — timing merchant se confirm karein."
  },
  "english-tea-house": {
    "branches": [
      {
        "name": "Gulberg Lahore",
        "address": "Sir Syed Road, Lahore 54000",
        "city": "Lahore",
        "hours": "Daily: 8:00 AM - 11:45 PM"
      },
      {
        "name": "DHA Phase 3 Lahore",
        "address": "68-Z Street 22, Lahore 54000",
        "city": "Lahore",
        "hours": "Daily: 8:00 AM - 11:45 PM"
      },
      {
        "name": "F7 Islamabad",
        "address": "Street 16, F-7, Islamabad",
        "city": "Islamabad",
        "hours": "Daily: 8:00 AM - 11:45 PM"
      },
      {
        "name": "Clifton Karachi",
        "address": "E Street, Karachi 75500",
        "city": "Karachi",
        "hours": "Daily: 8:00 AM - 11:45 PM"
      },
      {
        "name": "Dolmen Mall Karachi",
        "address": "Food Court, Dolmen Mall, Zone C - Block 7, Block 4 Clifton, Karachi",
        "city": "Karachi",
        "hours": "Daily: 12:00 PM - 11:45 PM"
      },
      {
        "name": "Gujranwala",
        "address": "Main GT Rd, next to Punjab Gate, Rahwali, Cantonment, Gujranwala",
        "city": "Gujranwala",
        "hours": "Daily: 8:00 AM - 11:45 PM"
      }
    ],
    "sourceUrl": "https://englishteahouse.pk/locations/gulberg-lahore",
    "checked": "2026-12-30",
    "note": "Official page par aur branches bhi hain — yahan main branches dikhaye gaye hain."
  },
  "nisa-sultan": {
    "branches": [
      {
        "name": "DHA Raya",
        "address": "Fairways Commercial, DHA Raya, Lahore 54000",
        "city": "Lahore",
        "hours": "Sun, Mon, Tue, Wed, Thu, Sat: 10:00 AM - 12:00 AM; Fri: 10:00 PM - 12:00 AM (as printed on official page)"
      },
      {
        "name": "Dolmen Mall Lahore",
        "address": "Plot #158, Sector A DHA Phase 6, Lahore 54000",
        "city": "Lahore",
        "hours": "Sun, Sat: 12:00 PM - 12:00 AM; Mon-Thu: 12:00 PM - 11:00 PM; Fri: 3:00 PM - 12:00 AM"
      },
      {
        "name": "Lake City",
        "address": "Lake City Roundabout, Lahore 54000",
        "city": "Lahore",
        "hours": "Daily: 10:00 AM - 12:00 AM"
      },
      {
        "name": "Gulberg III",
        "address": "Block C1, Gulberg III, Lahore",
        "city": "Lahore",
        "hours": null
      },
      {
        "name": "Kohinoor City Faisalabad",
        "address": "Kohinoor City Road, Faisalabad 38000",
        "city": "Faisalabad",
        "hours": "Daily: 12:00 PM - 11:59 PM"
      },
      {
        "name": "Mall of Gujranwala",
        "address": "GT Road, Gujranwala 52250",
        "city": "Gujranwala",
        "hours": "Sun, Thu, Fri, Sat: 3:00 PM - 1:00 AM; Mon, Tue, Wed: 3:00 PM - 12:00 AM"
      }
    ],
    "sourceUrl": "https://nisasultanofficial.com/locations",
    "checked": "2026-12-30",
    "note": "Official page par aur branches bhi hain — yahan main branches dikhaye gaye hain."
  },
  "the-monal": {
    "branches": [
      {
        "name": "Islamabad",
        "address": "Rooftop, Mall of Imarat, Islamabad Expressway, Islamabad",
        "city": "Islamabad",
        "hours": "Mon-Sun: 10:30 AM - 12:30 PM (as printed on official homepage)"
      },
      {
        "name": "Lahore",
        "address": "Liberty Chowk, Gulberg III, Lahore",
        "city": "Lahore",
        "hours": "Mon-Sat: 1:00 PM - 12:00 AM"
      },
      {
        "name": "Rawalpindi",
        "address": "Murree Road, Saddar, Rawalpindi",
        "city": "Rawalpindi",
        "hours": "Mon-Thu: 11:00 AM - 11:30 PM"
      },
      {
        "name": "Murree",
        "address": "Park Ridge Apartment, Lower Topa, Murree",
        "city": "Murree",
        "hours": "Mon-Sun: 9:00 AM - 12:00 AM"
      },
      {
        "name": "Peshawar",
        "address": "Peshawar Cantonment, Peshawar",
        "city": "Peshawar",
        "hours": "Mon-Sat: 12:00 PM - 11:30 PM"
      },
      {
        "name": "Bhera (Fusion)",
        "address": "Motorway Service Area, Bhera (North)",
        "city": "Bhera",
        "hours": "Mon-Sun: 7:00 AM - 2:00 AM"
      }
    ],
    "sourceUrl": "https://themonal.com/",
    "checked": "2026-12-30"
  },
  "california-pizza": {
    "branches": [
      {
        "name": "Bahadurabad Karachi",
        "address": "6 C Ismail Center, Main Bahadurabad, Karachi 75500",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "DHA Phase VI Karachi",
        "address": "Plot No 30-C, Lane No.10 Bukhari Commercial Area, Phase VI, DHA, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Dolmen Mall Clifton Karachi",
        "address": "Dolmen Mall Clifton, Clifton, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Dolmen Mall Tariq Rd Karachi",
        "address": "Food Court, Dolmen Mall Tariq Road, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Garden East Karachi",
        "address": "Makiya Corner, Nishtar Road, Garden East, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Gulshan-e-Iqbal Block 10 A Karachi",
        "address": "Block 10 A, Gulshan-e-Iqbal, Karachi",
        "city": "Karachi",
        "hours": null
      }
    ],
    "sourceUrl": "https://californiapizza.com.pk/blog/deep-pan-pizza-in-karachi/",
    "checked": "2026-12-30",
    "note": "Official page par aur branches bhi hain — yahan main branches dikhaye gaye hain. Official page par timing nahi di gayi — timing merchant se confirm karein."
  },
  "eggspectation-restaurant-cafe": {
    "branches": [
      {
        "name": "Kohsar Market Islamabad",
        "address": "Unit #01, Sector F-6/3, Kohsar Market, Islamabad 44000",
        "city": "Islamabad",
        "hours": "Ramadan Hours: 8:00 AM - 10:30 PM"
      },
      {
        "name": "Plot No AC-7 Karachi",
        "address": "Two Building, GNQ, AC-7, Block 4 Clifton, Karachi 75600",
        "city": "Karachi",
        "hours": "Ramadan Hours: 8:00 AM - 10:30 PM"
      },
      {
        "name": "Phase 6 DHA Lahore",
        "address": "61 Fairways Commercial Raya, Phase 6, Lahore 54000",
        "city": "Lahore",
        "hours": "Ramadan Hours: 8:00 AM - 10:30 PM"
      },
      {
        "name": "Dolmen Mall Lahore",
        "address": "Shop no G-32, Dolmen Mall, Phase 6, Lahore",
        "city": "Lahore",
        "hours": "Ramadan Hours: 8:00 AM - 10:30 PM"
      },
      {
        "name": "Boulevard 57 Lahore",
        "address": "Boulevard 57, Main Gulberg, Lahore 54000",
        "city": "Lahore",
        "hours": "Ramadan Hours: 8:00 AM - 10:30 PM"
      }
    ],
    "sourceUrl": "https://eggspectation.pk/pakistan/",
    "checked": "2026-12-30",
    "note": "Official page par aur branches bhi hain — yahan main branches dikhaye gaye hain. Timing official page par Ramadan hours ke naam se di gayi hai. Official page par gali ka mukammal address nahi, sirf area/branch ka naam hai — map link se jagah confirm karein."
  },
  "cafe-aylanto": {
    "branches": [
      {
        "name": "Clifton Karachi",
        "address": "D 141, Block 4, Clifton, Karachi 75600",
        "city": "Karachi",
        "hours": "7:45 AM - 12:00 AM"
      },
      {
        "name": "MM Alam Road Lahore",
        "address": "12C/1, MM Alam Road, Gulberg 3, Lahore",
        "city": "Lahore",
        "hours": "7:45 AM - 11:30 PM"
      }
    ],
    "sourceUrl": "https://cafeaylanto.org",
    "checked": "2026-12-30"
  },
  "liberty-books": {
    "branches": [
      {
        "name": "Flagship Store Clifton Karachi",
        "address": "Shop No G2, Plot GP-05, Adjacent Block 5, Clifton, Karachi",
        "city": "Karachi",
        "hours": "Sun-Thu: 11:00 AM - 11:00 PM; Fri: 3:00 PM - 12:00 AM; Sat: 11:00 AM - 12:00 AM"
      },
      {
        "name": "Dolmen Mall Clifton Karachi",
        "address": "Shop No Ground 27-28, G Floor, Dolmen Mall Clifton, Karachi",
        "city": "Karachi",
        "hours": "Sun-Thu: 11:00 AM - 11:00 PM; Fri: 3:00 PM - 12:00 AM; Sat: 11:00 AM - 12:00 AM"
      },
      {
        "name": "Dolmen Mall Tariq Road Karachi",
        "address": "Shop No TF-26, 3rd Floor, Dolmen Mall Tariq Road, PECHS, Karachi",
        "city": "Karachi",
        "hours": "Sun-Thu: 12:00 PM - 10:00 PM; Fri: 3:00 PM - 11:00 PM; Sat: 12:00 PM - 11:00 PM"
      },
      {
        "name": "DHA Clearance Outlet Karachi",
        "address": "17-C, South Park Avenue, Phase 2 Extension, DHA, Karachi",
        "city": "Karachi",
        "hours": "Mon-Sun: 11:00 AM - 10:00 PM"
      },
      {
        "name": "Shaheed-e-Millat Road Karachi",
        "address": "Delhi Mercantile Society, P.E.C.H.S., Karachi 75400",
        "city": "Karachi",
        "hours": "Mon-Sun: 10:00 AM - 10:00 PM"
      },
      {
        "name": "Packages Mall Lahore",
        "address": "Shop # 1021-A, First Floor, Packages Mall, Walton Rd, Nishtar Town, Lahore",
        "city": "Lahore",
        "hours": "Mon-Sat: 11:00 AM - 10:00 PM; Sun: 2:00 PM - 10:00 PM"
      }
    ],
    "sourceUrl": "https://libertybooks.com/pages/our-bookstores",
    "checked": "2026-12-30",
    "note": "Official page par aur branches bhi hain — yahan main branches dikhaye gaye hain."
  },
  "hobnob-bakery": {
    "branches": [
      {
        "name": "Tipu Sultan Road Karachi",
        "address": "Shop No.12, Sky Garden Building, Tipu Sultan Rd, Muhammad Ali CHS (MACHS), Karachi",
        "city": "Karachi",
        "hours": "Monday-Friday: 10:00 AM - 11:00 PM; Saturday-Sunday: 9:00 AM - 1:00 PM (as printed on official page)"
      }
    ],
    "sourceUrl": "https://cakes.hobnob.pk/",
    "checked": "2026-12-30"
  },
  "kababjees-bakers": {
    "branches": [
      {
        "name": "Rashid Minhas Road Karachi",
        "address": "Plot 5, Flat 6, Rashid Minhas Rd, Block 6, Gulshan-e-Iqbal, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Korangi No 5 Karachi",
        "address": "SA-01, Sector 43-B, Korangi Township, Korangi, Karachi 75500",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Gulistan-e-Johar Karachi",
        "address": "Shop no. 1 & 2, Darussalam Prime, Block 14, Gulistan-e-Jauhar, near Baloch Ice-Cream, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Model Colony Karachi",
        "address": "115 A, Alamgir Co-operative Housing Society, Model Colony, opp. Alamgir Masjid, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "M.A. Jinnah Karachi",
        "address": "Shop 6, Falak Arcade, Plot 91, Deputy Line, Saddar, next to Kababjees Express, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Mosamiat Karachi",
        "address": "Shop # 01 & 02, Nabi View Apartments, Main University Road, near Mosamiyat, Karachi",
        "city": "Karachi",
        "hours": null
      }
    ],
    "sourceUrl": "https://locations.thekababjeesbakers.com/",
    "checked": "2026-12-30",
    "note": "Official page par aur branches bhi hain — yahan main branches dikhaye gaye hain. Official page par timing nahi di gayi — timing merchant se confirm karein."
  },
  "p-f-changs-pakistan": {
    "branches": [
      {
        "name": "F6 Markaz Islamabad",
        "address": "2nd floor, Kingsley Arcade, 24 F6 School Rd, F-6 Markaz, Islamabad 44000",
        "city": "Islamabad",
        "hours": null
      },
      {
        "name": "DHA Raya Phase VI Lahore",
        "address": "Fairways Commercial, Building 80, 3rd Floor, Defence Raya Golf Resort, Sector M, DHA Phase 6, Lahore",
        "city": "Lahore",
        "hours": null
      },
      {
        "name": "M.M. Alam Road Lahore",
        "address": "17-C1 MM Alam Rd, Block C1, Gulberg III, Lahore 54000",
        "city": "Lahore",
        "hours": null
      },
      {
        "name": "Lake City Lahore",
        "address": "C44, 18-1 Abdul Qadeer Khan Rd, Block M3A, Lake City, Lahore",
        "city": "Lahore",
        "hours": null
      }
    ],
    "sourceUrl": "https://pfchangspk.com/locations",
    "checked": "2026-12-30"
  },
  "fuchsia": {
    "branches": [
      {
        "name": "Clifton Karachi",
        "address": "D 141, Block 4, Clifton, Karachi 75600",
        "city": "Karachi",
        "hours": "12:00 PM - 11:30 PM"
      },
      {
        "name": "Hali Road Lahore",
        "address": "119/E-1, Hali Road, Gulberg 3, Lahore",
        "city": "Lahore",
        "hours": "12:00 PM - 11:30 PM"
      }
    ],
    "sourceUrl": "https://www.fuchsiapk.com/",
    "checked": "2026-12-30"
  },
  "kababjees": {
    "branches": [
      {
        "name": "Do Darya",
        "address": "Do Darya, Karachi",
        "city": "Karachi",
        "hours": "Monday-Sunday: 4:30 PM - 1:00 AM"
      },
      {
        "name": "Shaheed-e-Millat",
        "address": "Shaheed-e-Millat, Karachi",
        "city": "Karachi",
        "hours": "Monday-Sunday: 5:00 PM - 1:00 AM"
      },
      {
        "name": "Highway",
        "address": "Highway, Karachi",
        "city": "Karachi",
        "hours": "Monday-Sunday: 5:00 PM - 1:00 AM"
      },
      {
        "name": "Falcon Malir",
        "address": "Falcon Malir, Karachi",
        "city": "Karachi",
        "hours": "Monday-Sunday: 5:00 PM - 1:00 AM"
      },
      {
        "name": "Hyderabad",
        "address": "Hyderabad",
        "city": "Hyderabad",
        "hours": "Monday-Sunday: 5:00 PM - 1:30 AM"
      },
      {
        "name": "Lahore",
        "address": "Lahore",
        "city": "Lahore",
        "hours": "Monday-Sunday: 4:00 PM - 12:00 AM"
      }
    ],
    "sourceUrl": "https://kababjees.com",
    "checked": "2026-12-30",
    "note": "Official page par gali ka mukammal address nahi, sirf area/branch ka naam hai — map link se jagah confirm karein."
  },
  "kababjees-express": {
    "branches": [
      {
        "name": "Dany Icon Karachi",
        "address": "Plot # CL, 2 Khayaban-e-Iqbal Rd, Civil Lines, Karachi 75530",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Defence View Karachi",
        "address": "Royal Tower, Plot no 71 & 84, Deh Drigh Road, Korangi Road, Defence View, Karachi 75500",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Falcon Malir Karachi",
        "address": "PAF Housing Scheme, Sector 44, Gulzar-e-Hijri Scheme 33, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Sindhi Muslim Karachi",
        "address": "Amber Plaza, Bukhari Rd, Sindhi Muslim Cooperative Housing Society Block A, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Dolmen Mall Tariq Road Karachi",
        "address": "Dolmen Center, Tariq Rd, Block 2/3 P.E.C.H.S., Karachi 75400",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Bahawalpur",
        "address": "Multan Road, near Bahawalpur Light Tower, Bahawalpur",
        "city": "Bahawalpur",
        "hours": null
      }
    ],
    "sourceUrl": "https://location.kababjeesexpress.com/",
    "checked": "2026-12-30",
    "note": "Official page par aur branches bhi hain — yahan main branches dikhaye gaye hain. Official page par timing nahi di gayi — timing merchant se confirm karein."
  },
  "sugreve": {
    "branches": [
      {
        "name": "I-8 Markaz Islamabad",
        "address": "Shop No. G-09 & 10, Ground Floor, Plot # 27 (VISTA), I-8 Markaz, Islamabad",
        "city": "Islamabad",
        "hours": null
      }
    ],
    "sourceUrl": "https://www.sugreve.com/",
    "checked": "2026-12-30"
  },
  "brim": {
    "branches": [
      {
        "name": "Gulberg Lahore",
        "address": "Mall 1, 94-D Main Boulevard, Gulberg, Lahore",
        "city": "Lahore",
        "hours": null
      },
      {
        "name": "DHA Phase 6 Lahore",
        "address": "Building No. 138 MB, Sector J, DHA Phase 6, Lahore",
        "city": "Lahore",
        "hours": null
      },
      {
        "name": "DHA Phase 4 Lahore",
        "address": "Sector FF, DHA Phase 4, Lahore",
        "city": "Lahore",
        "hours": "Monday: 12:00 PM - 3:00 AM (next day) - only Monday shown in official snippet"
      },
      {
        "name": "Elysium Islamabad",
        "address": "3 Jinnah Avenue, Elysium Mall, Blue Area, Islamabad 44000",
        "city": "Islamabad",
        "hours": null
      },
      {
        "name": "I-8 Markaz Islamabad",
        "address": "I-8 Markaz, Mosaic Plaza, Islamabad",
        "city": "Islamabad",
        "hours": "Monday: 12:00 PM - 3:00 AM (next day) - only Monday shown in official snippet"
      },
      {
        "name": "Bahria Town Rawalpindi",
        "address": "3 SVC Road, Bahria Town, Rawalpindi 46620",
        "city": "Rawalpindi",
        "hours": null
      }
    ],
    "sourceUrl": "https://brimburgers.pk/locations",
    "checked": "2026-12-30",
    "note": "Official page par aur branches bhi hain — yahan main branches dikhaye gaye hain."
  },
  "fresh-basket": {
    "branches": [
      {
        "name": "Badar DHA Karachi",
        "address": "Main 26th Street, off Badar Commercial, Phase V DHA, Karachi",
        "city": "Karachi",
        "hours": "Mon-Sun: 9:00 AM - 11:00 PM"
      },
      {
        "name": "Khayaban-e-Shahbaz DHA Karachi",
        "address": "Shop 3 & 4, Main Khayaban-e-Shahbaz, Phase VI DHA, Karachi 75500",
        "city": "Karachi",
        "hours": "Mon-Sun: 9:00 AM - 10:00 PM"
      }
    ],
    "sourceUrl": "https://freshbasket.com.pk/pages/about",
    "checked": "2026-12-30"
  },
  "chaaye-khana": {
    "branches": [
      {
        "name": "F-6 Islamabad",
        "address": "Shop # 11, Block B, United Bakery Plaza, Super Market, F-6, Islamabad",
        "city": "Islamabad",
        "hours": null
      },
      {
        "name": "F-7 Markaz Islamabad",
        "address": "First Floor, Plot 06-C, Markaz, College Road, F-7, Islamabad",
        "city": "Islamabad",
        "hours": null
      },
      {
        "name": "Centaurus Mall Islamabad",
        "address": "3rd Floor, Centaurus Mall, Jinnah Avenue, Islamabad",
        "city": "Islamabad",
        "hours": null
      },
      {
        "name": "F-11 Markaz Islamabad",
        "address": "1st Floor, Crown Plaza, Mehr Ali Road, F-11 Markaz, Islamabad",
        "city": "Islamabad",
        "hours": null
      },
      {
        "name": "I-8 Islamabad",
        "address": "Plot # 16, 1st Floor, Fantom Mall, I-8, Islamabad",
        "city": "Islamabad",
        "hours": null
      },
      {
        "name": "DHA Phase 2 Islamabad",
        "address": "Plaza 15, Sector E Commercial, DHA Phase II, Islamabad 45730",
        "city": "Islamabad",
        "hours": null
      }
    ],
    "sourceUrl": "https://www.chaayekhana.com/franchises-new",
    "checked": "2026-12-30",
    "note": "Official page par aur branches bhi hain — yahan main branches dikhaye gaye hain. Official page par timing nahi di gayi — timing merchant se confirm karein. Kuch address official page par adhooray likhay hain."
  },
  "dunkin": {
    "branches": [
      {
        "name": "Clifton Karachi",
        "address": "Clifton, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Tipu Sultan Karachi",
        "address": "Tipu Sultan, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Gulistan-e-Johar Karachi",
        "address": "Gulistan-e-Johar, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "University Road Gulshan Karachi",
        "address": "Ground Floor Shop, Plot # Commercial 1, Gulshan Block 16, University Road, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Block H North Nazimabad Karachi",
        "address": "Shop no. 9, Ground Floor, Sheikh Heights, Plot No. B105, Block H, North Nazimabad, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Bukhari DHA Karachi",
        "address": "15-C, 13th Lane, Khayaban-e-Bukhari, Bukhari Commercial Area, Phase 6 DHA, Karachi",
        "city": "Karachi",
        "hours": null
      }
    ],
    "sourceUrl": "https://www.dunkindonuts.pk/llms.txt",
    "checked": "2026-12-30",
    "note": "Official page par aur branches bhi hain — yahan main branches dikhaye gaye hain. Official page par timing nahi di gayi — timing merchant se confirm karein. Official page par gali ka mukammal address nahi, sirf area/branch ka naam hai — map link se jagah confirm karein."
  },
  "paolas-cosa-nostra": {
    "branches": [
      {
        "name": "Gulberg Lahore",
        "address": "Gulberg, Lahore",
        "city": "Lahore",
        "hours": null
      }
    ],
    "sourceUrl": "https://www.paolas.pk/paolas-story",
    "checked": "2026-12-30",
    "note": "Official page par gali ka mukammal address nahi, sirf area/branch ka naam hai — map link se jagah confirm karein."
  },
  "chashni": {
    "branches": [
      {
        "name": "F-7/2 Islamabad",
        "address": "Street 16, F-7/2, Islamabad",
        "city": "Islamabad",
        "hours": "Open everyday: 9:00 AM - 10:00 PM"
      },
      {
        "name": "DHA Phase 2 Islamabad",
        "address": "Plaza # 16, Jinnah Boulevard, Sector E, DHA Phase 2, Islamabad",
        "city": "Islamabad",
        "hours": "Open everyday: 9:00 AM - 10:00 PM"
      },
      {
        "name": "Saddar Rawalpindi",
        "address": "Shop #5/2 and 5/2-A, Harding Road, Saddar, Rawalpindi",
        "city": "Rawalpindi",
        "hours": "Open everyday: 9:00 AM - 10:00 PM"
      },
      {
        "name": "D Ground Faisalabad",
        "address": "4 D Ground Market, Faisalabad",
        "city": "Faisalabad",
        "hours": "Open everyday: 9:00 AM - 10:00 PM"
      },
      {
        "name": "Gulgasht Multan",
        "address": "19-A, Gulgasht Colony, Multan",
        "city": "Multan",
        "hours": "Open everyday: 9:00 AM - 10:00 PM"
      },
      {
        "name": "Jail Road Lahore",
        "address": "10 Jail Road, Lahore",
        "city": "Lahore",
        "hours": "Open everyday: 9:00 AM - 10:00 PM"
      }
    ],
    "sourceUrl": "https://chashni.pk/locations",
    "checked": "2026-12-30",
    "note": "Official page par aur branches bhi hain — yahan main branches dikhaye gaye hain."
  },
  "burger-oclock": {
    "branches": [
      {
        "name": "DHA Sehar Karachi",
        "address": "Plot # 10-C, intersection of Ittehad Commercial Lane 9 & Khayaban-e-Nishat, Ittehad Commercial Area, Phase 6 DHA, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "SMCHS Karachi",
        "address": "Plot # 104-A, Ground floor, Captain Fareed Bukhari Shaheed Road, Sindhi Muslim Cooperative Housing Society Block A, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Gulshan-e-Iqbal Karachi",
        "address": "Plot SB-3, Allama Shabbir Ahmed Usmani Rd (Next to Kaybees), Block 4 Gulshan-e-Iqbal, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Dolmen Mall Clifton Karachi",
        "address": "Food court, Dolmen Mall, Sea View Rd, Block 4 Clifton, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Gulberg Lahore",
        "address": "Plot # 95, Mall 95, Block D1 Gulberg III, Lahore 54000",
        "city": "Lahore",
        "hours": null
      },
      {
        "name": "DHA Phase 4 Lahore",
        "address": "227, DHA Phase 4, Sector FF, Lahore",
        "city": "Lahore",
        "hours": null
      }
    ],
    "sourceUrl": "https://locations.burgeroclock.com.pk/",
    "checked": "2026-12-30",
    "note": "Official page par aur branches bhi hain — yahan main branches dikhaye gaye hain. Official page par timing nahi di gayi — timing merchant se confirm karein."
  },
  "desi-table": {
    "branches": [
      {
        "name": "Mall of Gujranwala",
        "address": "Mall of Gujranwala, Main GT Road, Gujranwala",
        "city": "Gujranwala",
        "hours": null
      },
      {
        "name": "Main Boulevard Gulberg Lahore",
        "address": "Main Boulevard Gulberg, near KFC, Lahore",
        "city": "Lahore",
        "hours": null
      }
    ],
    "sourceUrl": "https://desitable.pk/",
    "checked": "2026-12-30"
  },
  "saltn-pepper-restaurant": {
    "branches": [
      {
        "name": "Mall Road Lahore",
        "address": "26, Mall Road, Lahore",
        "city": "Lahore",
        "hours": null
      },
      {
        "name": "Liberty Market Lahore",
        "address": "48 - Commercial Zone, Liberty Market, Lahore",
        "city": "Lahore",
        "hours": null
      },
      {
        "name": "Village MM Alam Road Lahore",
        "address": "103-B II, MM Alam Road, Lahore",
        "city": "Lahore",
        "hours": null
      },
      {
        "name": "Kohinoor City Faisalabad",
        "address": "14-Kohinoor City, Faisalabad",
        "city": "Faisalabad",
        "hours": null
      }
    ],
    "sourceUrl": "https://saltnpepper.com.pk/publications",
    "checked": "2026-12-30",
    "note": "Official page par aur branches bhi hain — yahan main branches dikhaye gaye hain. Official page par timing nahi di gayi — timing merchant se confirm karein."
  },
  "rinas-kitchenette": {
    "branches": [
      {
        "name": "F6 Islamabad",
        "address": "10 Street 25A, F-6, Islamabad",
        "city": "Islamabad",
        "hours": "Daily: 12:00 PM - 1:00 AM (next day)"
      },
      {
        "name": "DHA Phase 3 Lahore",
        "address": "Commercial Block 242 Y, Phase 3, DHA, Lahore",
        "city": "Lahore",
        "hours": null
      },
      {
        "name": "Gulberg 2 Lahore",
        "address": "64 Fountain Avenue, Main Boulevard, Block H, Gulberg 2, Lahore",
        "city": "Lahore",
        "hours": null
      },
      {
        "name": "Dolmen Mall Lahore",
        "address": "Sector A, DHA Phase 6, Dolmen Mall, Lahore",
        "city": "Lahore",
        "hours": null
      }
    ],
    "sourceUrl": "https://rinas.pk/",
    "checked": "2026-12-30"
  },
  "bounce": {
    "branches": [
      {
        "name": "Ocean Mall Karachi",
        "address": "Second Floor, Ocean Mall, Karachi",
        "city": "Karachi",
        "hours": "Mon-Thu: 2:00 PM - 11:00 PM; Fri: 3:00 PM - 11:00 PM; Sat-Sun: 1:00 PM - 11:00 PM"
      }
    ],
    "sourceUrl": "https://bounce.pk/find-us/",
    "checked": "2026-12-30"
  },
  "gloria-jeans-coffees": {
    "branches": [
      {
        "name": "Jail Road Lahore",
        "address": "89 D Jail Rd, G.O.R. I, Lahore 54000",
        "city": "Lahore",
        "hours": null
      },
      {
        "name": "Mall of Lahore",
        "address": "Tufail Rd, Cantt, Lahore",
        "city": "Lahore",
        "hours": "9:30 AM to 12:30 AM"
      },
      {
        "name": "Emporium Mall Lahore",
        "address": "2nd Floor Food Court, Emporium Mall, Commercial Area Phase 2 Johar Town, Lahore",
        "city": "Lahore",
        "hours": null
      },
      {
        "name": "Garden Town Lahore",
        "address": "23 Street A, Ali Block, Garden Town, Lahore",
        "city": "Lahore",
        "hours": null
      },
      {
        "name": "Packages Mall Lahore",
        "address": "Packages Mall, Main Walton Road, Nishtar Town, Lahore",
        "city": "Lahore",
        "hours": null
      },
      {
        "name": "Gulberg III Lahore (Corporate Store)",
        "address": "25-B/2 Mian Mehmood Ali Kasuri Road, Block B2 Gulberg III, Lahore",
        "city": "Lahore",
        "hours": null
      }
    ],
    "sourceUrl": "https://gloriajeanscoffees.com.pk/store-locator/",
    "checked": "2026-12-30",
    "note": "Official page par aur branches bhi hain — yahan main branches dikhaye gaye hain."
  },
  "almas-collection-jewelers": {
    "branches": [
      {
        "name": "Saddar Karachi (Head Office)",
        "address": "Shop No 3, Gem Plaza, Zaib-un-Nisa Street, Saddar, Karachi",
        "city": "Karachi",
        "hours": "Mon-Sat: 11:00 AM - 8:00 PM (business hours on official site)"
      },
      {
        "name": "Clifton Karachi",
        "address": "Shop No 1 & 46, The Plaza, Do Talwar, Clifton, Karachi",
        "city": "Karachi",
        "hours": "Mon-Sat: 11:00 AM - 8:00 PM (business hours on official site)"
      },
      {
        "name": "LuckyOne Mall Karachi",
        "address": "Outlet G1A, Ground Floor, LuckyOne Mall, Karachi",
        "city": "Karachi",
        "hours": "Mon-Sat: 11:00 AM - 8:00 PM (business hours on official site)"
      },
      {
        "name": "Malir Cantt Karachi",
        "address": "Pakistan Chowk, next to Meezan Bank HQ, 25 Mech. Div, Malir Cantonment, Karachi",
        "city": "Karachi",
        "hours": "Mon-Sat: 11:00 AM - 8:00 PM (business hours on official site)"
      },
      {
        "name": "DHA Lahore",
        "address": "Shop 9, Goldcrest Mall, DHA Phase 4, Lahore",
        "city": "Lahore",
        "hours": "Mon-Sat: 11:00 AM - 8:00 PM (business hours on official site)"
      },
      {
        "name": "Islamabad",
        "address": "ZETA 1 Mall, LG, GT Road, opp. DHA, Islamabad",
        "city": "Islamabad",
        "hours": "Mon-Sat: 11:00 AM - 8:00 PM (business hours on official site)"
      }
    ],
    "sourceUrl": "https://almasjewelers.com/pages/contact-us",
    "checked": "2026-12-30"
  },
  "the-cracking-kernel-cafe-and-deli": {
    "branches": [
      {
        "name": "DHA Phase 5 Lahore",
        "address": "1st Floor, 254, Sector G, Phase 5 D.H.A, Lahore (Above Ferozsons Bookshop)",
        "city": "Lahore",
        "hours": "Open Daily: 12:00 PM - 12:00 AM"
      }
    ],
    "sourceUrl": "https://www.thecrackingkernel.com/",
    "checked": "2026-12-30"
  },
  "padelverse": {
    "branches": [
      {
        "name": "Korangi Karachi",
        "address": "Plot no H-3/A, Sector No 5, Road No 3000, EBM Causeway, Korangi Industrial Area, Karachi",
        "city": "Karachi",
        "hours": "Monday-Sunday: 8:00 AM - 2:00 AM"
      }
    ],
    "sourceUrl": "https://padelverse.net/contact/",
    "checked": "2026-12-30"
  },
  "bar-b-q-tonight": {
    "branches": [
      {
        "name": "Clifton Karachi",
        "address": "Com 5/1, Boating Basin, Clifton Block 5, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Dolmen Mall Clifton Karachi",
        "address": "Food Court, Marine Drive, Dolmen City Mall, Block 4, 2nd Floor, Shop #13/14, Clifton, Karachi",
        "city": "Karachi",
        "hours": "1:00 PM - 1:00 AM, 7 days a week"
      },
      {
        "name": "Malir Cantt Karachi",
        "address": "Askari Shop #1, Mess #1, Zahidan Line, Malir Cantt, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Lucky One Mall Karachi",
        "address": "Lucky One Mall, PS-I, Main Rashid Minhas Road, Block 21, Opp. UBL Sports Complex, FB Area, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Highway Karachi",
        "address": "Highway (M9 Karachi-Hyderabad Motorway), Gadap Town, near Karachi Toll Plaza, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Defence Lahore",
        "address": "Z-27 Commercial Area, Phase III DHA, Lahore",
        "city": "Lahore",
        "hours": "1:00 PM - 1:00 AM, 7 days a week"
      }
    ],
    "sourceUrl": "https://www.barbq-tonight.com/branches",
    "checked": "2026-12-30",
    "note": "Official page par aur branches bhi hain — yahan main branches dikhaye gaye hain."
  },
  "kababjees-pizza": {
    "branches": [
      {
        "name": "Bahria Town Karachi",
        "address": "Plot #2, Theme Park, Showroom No 7 & 8, Mall One, opposite Begum Akhter Rukhsana Memorial Trust Hospital, Bahria Town, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "BMCHS Karachi",
        "address": "3 CP & Berar Society Rd No. 2, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Johar Karachi",
        "address": "Abdul Wahab St, Block 3, Gulistan-e-Johar, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Clifton Karachi",
        "address": "Farier Town, Shop Number 1-2, Clifton Block 8, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Defence View Karachi",
        "address": "Royal Tower, Plot No 71, Korangi Road, Defence View, opposite Imtiaz Supermarket, Karachi",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "Faisalabad",
        "address": "Iqbal St, Zia Colony, Raza Town, Canal Road, Faisalabad",
        "city": "Faisalabad",
        "hours": null
      }
    ],
    "sourceUrl": "https://location.kababjeespizza.com/",
    "checked": "2026-12-30",
    "note": "Official page par aur branches bhi hain — yahan main branches dikhaye gaye hain. Official page par timing nahi di gayi — timing merchant se confirm karein."
  },
  "yum-chinese-and-thai": {
    "branches": [
      {
        "name": "Clifton Karachi",
        "address": "E Street, Karachi 75500",
        "city": "Karachi",
        "hours": "Daily: 12:00 PM - 11:45 PM"
      },
      {
        "name": "Dolmen Mall Karachi",
        "address": "Food Court, Dolmen Mall, Zone C - Block 7, Block 4 Clifton, Karachi 75600",
        "city": "Karachi",
        "hours": "Daily: 12:00 PM - 11:45 PM"
      },
      {
        "name": "DHA Phase 3 Lahore",
        "address": "Plot C-72, Sector Z, DHA Phase 3, Lahore",
        "city": "Lahore",
        "hours": "Daily: 12:00 PM - 11:45 PM"
      },
      {
        "name": "Gulberg Lahore",
        "address": "24 Sir Syed Road, Lahore",
        "city": "Lahore",
        "hours": "Daily: 12:00 PM - 11:45 PM"
      },
      {
        "name": "F7 Islamabad",
        "address": "Street 16, F-7, Islamabad 44210",
        "city": "Islamabad",
        "hours": "Daily: 12:00 PM - 11:45 PM"
      },
      {
        "name": "Fazeel Town Faisalabad",
        "address": "204 Canal Expressway, Faisalabad 38000",
        "city": "Faisalabad",
        "hours": "Daily: 12:00 PM - 11:45 PM"
      }
    ],
    "sourceUrl": "https://yumpakistan.pk/locations",
    "checked": "2026-12-30",
    "note": "Official page par aur branches bhi hain — yahan main branches dikhaye gaye hain."
  },
  "smash-x": {
    "branches": [
      {
        "name": "KDA Karachi",
        "address": "KDA Residence Club, KDA Scheme 1, Karachi",
        "city": "Karachi",
        "hours": "Open till 2:00 AM daily; Fri-Sat till 4:00 AM (opening time not stated)"
      },
      {
        "name": "Gulshan Karachi",
        "address": "Off Main University Road, Block 6, Gulshan-e-Iqbal, Karachi",
        "city": "Karachi",
        "hours": "Open till 2:00 AM daily; Fri-Sat till 4:00 AM (opening time not stated)"
      },
      {
        "name": "Bahadurabad Karachi",
        "address": "Bahadurabad Rd No. 24, Khokhan Society, Bahadur Yar Jung CHS, Karachi",
        "city": "Karachi",
        "hours": "Open till 2:00 AM daily; Fri-Sat till 4:00 AM (opening time not stated)"
      }
    ],
    "sourceUrl": "https://www.smashxpk.com/",
    "checked": "2026-12-30"
  },
  "caffe-praha": {
    "branches": [
      {
        "name": "E Street Karachi",
        "address": "C33, E St, Block 4 Clifton, Karachi 75300",
        "city": "Karachi",
        "hours": null
      },
      {
        "name": "F-6 Markaz Islamabad",
        "address": "Ground Floor, Shop 2, Plot 18 Agha Khan Rd, F-6 Markaz, Islamabad",
        "city": "Islamabad",
        "hours": "8:00 AM - 11:45 PM"
      },
      {
        "name": "Gulberg Lahore",
        "address": "Gulberg 2, Lahore",
        "city": "Lahore",
        "hours": "8:00 AM - 11:45 PM"
      }
    ],
    "sourceUrl": "https://www.caffepraha.com/stores",
    "checked": "2026-12-30"
  }
};

/** Google Maps search link — sada link, API key nahi chahiye. */
export function mapSearchUrl(merchantName: string, cityName?: string): string {
  const q = cityName ? `${merchantName} ${cityName}` : `${merchantName} Pakistan`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

export function branchMapUrl(branch: MerchantBranch, merchantName: string): string {
  const q = `${merchantName} ${branch.address} ${branch.city}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

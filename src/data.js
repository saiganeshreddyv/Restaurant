/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const MENU_ITEMS = [
  // Small Plates
  {
    id: 'samosa-tart',
    name: 'Samosa Tart',
    description: 'Spiced peas & potato with gold-leaf pastry and dynamic tamarind drizzle.',
    price: 18,
    category: 'small_plates',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAxPxGQLdyx1QwhEfdMmTA4ejaKEGRlBIKcji2FU2TKVd4l3eFRhWFsPshXYY72WcojSecy0AjRBP9F7g2DPo9S4RrCJCkzZ4Tywh_dmBYwEygjYr3Fgg0n0Lo1LtbYj7xmaT2CJtsiDCFYxRI06tWxUF3RX3pDgsvCrdQuE18Ic1k4dAnq8rk5ohVobh3QnVjSeyz3QYaaNWrBljf6W8jSZ2X8YFZ-FVq_bjKOYQ2a0qb8DiYDAP233sqi59yqqeZC9peSHjYq_ew',
    spicyLevel: 1,
    isVegetarian: true,
    allergens: ['Gluten', 'Dairy'],
    chefSpecial: false
  },
  {
    id: 'truffle-naan',
    name: 'Truffle Naan',
    description: 'Clay oven flatbread infused with rich aromatic black truffle butter.',
    price: 14,
    category: 'small_plates',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9JDYvPfwJ7rttpAWPbBdWFfwknoWxmhQknHntcsm-mqpzD4qbixHsWbFJhane_ao9B8IK0rSBOQGjWrfPACWwL3sJyGKLK0qSzErRcqMuEbyXgpT6Kvf-_LyHVRvJ7fLTHtUSRMSbnfUmN-YPIEsnbrKrvTuk1sIJNtzKrtJN0KnxVgBkoDXeMOpskBqsUQIDUl-3Omji16G7jIZfIiXwprlS08ouKc5iScjIinbULELp46aMi5DXpUdPMhtd1_qcE6Wrwq1uUQY',
    spicyLevel: 0,
    isVegetarian: true,
    allergens: ['Gluten', 'Dairy'],
    chefSpecial: true
  },
  {
    id: 'gunpowder-scallops',
    name: 'Gunpowder Scallops',
    description: 'Pan-seared king scallops crusted with dry lentil spice blend, coconut foam.',
    price: 24,
    category: 'small_plates',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFK1246NrPFSYq7iDwb7XFr2_iUs6Uv9g96lcQnxkXX9jq8V7GYemz94V4nGZgzqmqUGZqQJzEJXwcNlIQPI87HIlUWNpYsf5TmwkvbcqmuaPAbfIDwzxeZYiwIyjaHvvCt_bSY7T8y_fiNNaP0k5Ega7P4jNhY0WhHZHkABSj5Tv5jEhEuihQSSRONnhh4Uzm3YQ8K2usTKtws8RclfJF2PpbLzrOfMGU1vXRagutlsN0v6ovz39VeR8Py-20IITNvR7HsVSuPyw',
    spicyLevel: 2,
    isVegetarian: false,
    allergens: ['Shellfish', 'Dairy'],
    chefSpecial: true
  },
  {
    id: 'beetroot-galoutee',
    name: 'Avocado & Beetroot Chaat',
    description: 'Deconstructed street-style snack with purple potatoes, avocado mash, and pomegranate mist.',
    price: 16,
    category: 'small_plates',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwMfjmCxRc-Gwhg-CH_ffooUMKcazaRCu0B7LwkITe9uigeFm51IEG-SKH3VUE4hjGy-BImELCAHRhio2jEtrSN9By0n05ng5X-9xwcLxFsubbwgdfhi1ip2_X-Os6Xkq0jyPPzffP0LmcGYM1IyOhwvMWQJFmHjPtV5UxjGO0WSBx-8UDo-QvFlJwaTgY-AwA3rqJSWVk3tdLnXo_ezcdL8UG9SkMw7JHThLUkITGDlIz0CQ3u9FWvh0U-w9CUnkCFrl0n-esqLc',
    spicyLevel: 1,
    isVegetarian: true,
    isGlutenFree: true,
    allergens: [],
    chefSpecial: false
  },

  // Main Courses
  {
    id: 'dum-biryani',
    name: 'Dum Biryani',
    description: 'Slow-cooked aromatic premium basmati rice and hand-roasted spices with saffron veil.',
    price: 34,
    category: 'main_courses',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCBmYlM1I0QJFKRm1vICP5cdcXkA4-0CWz00SXG32doRxalQtDvr_oKCtUZ_j_LHN_lem9KC0JfpH6nZIrl9AEe1gBLoa5C_9k4MrCKul9vPZnyMRbPUkvnOUeH_yWaEc0ONslgLO5fWsnJkHihToCp7802Y-B-2Wy23_pvtk7zDHiCP7dMir57_0-CRLlaolxhcpJMDQfDc1w5K59mYGq3C7AvA5RxlpGscyHNqETWcBb4iRi979Zhe75FRZR0DIj32b9fxFxYxI',
    spicyLevel: 2,
    isVegetarian: false,
    allergens: ['Dairy', 'Gluten'],
    chefSpecial: true
  },
  {
    id: 'butter-chicken',
    name: 'Smoked Butter Chicken',
    description: 'Tandoor chicken supreme cooked in charcoal smoke, with a velvety plum-tomato sauce.',
    price: 32,
    category: 'main_courses',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBsvgNY-GuparuGugD6dP65wWca12Nxnv-wp-3V-XeRmVM9l1xmuQVH-09vCmlz6IR2C9OjOrviiOOMnN8ULcboiqRK3J0iggkLjQzqjgAeL9AskwVTWtyPRsa3B8RDDKQeFL--tk7zEXdI6j6UthJixoJB1odkWpH8JjH_bXmDtVoUFSfzmlOFH8ipm3kWEcdf-zAu2IeaoNn93oA27VCcfs-RFsldxIcJcslZjgyrLuhn4xaLQymArFcifjL422QPMwgkkEStjT0',
    spicyLevel: 1,
    isVegetarian: false,
    isGlutenFree: true,
    allergens: ['Dairy', 'Nuts'],
    chefSpecial: false
  },
  {
    id: 'lamb-shank',
    name: 'Royal Lamb Shank Rogan Josh',
    description: 'Slow-braised British lamb shank with Kashmiri chilies, cockscomb flower extract, and home-churned ghee.',
    price: 38,
    category: 'main_courses',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYL7RUow3YfdWmwEMmcMWWMcZCNEw4GCWNPT8xYFI8x4Y6oB4Ucfd0bX2RkSpacILfwvn24L2W2eol9TGZoBTXYkWJbtNzEuRM1IxdstsFNTPFZW8Ex-mbOQNQyYsah3DZ-KAkHoMn4NRO0dWKZVP31ZbV7umBqpOZm4P7Tbm95DY0fJSMlJ3J8Mt5mS_-W2JLMKA-Tr4uW5mXlYi4QJRkSwfX0wCWY9KvV9VQhpM6mSwlnxAebVnLsCp32Xp__GVNz0iTBoeEuKs',
    spicyLevel: 2,
    isGlutenFree: true,
    allergens: ['Dairy'],
    chefSpecial: true
  },
  {
    id: 'paneer-en-croute',
    name: 'Paneer en Croûte',
    description: 'Cottage cheese layers encrusted in golden baked pastry served with rich almond-saffron glaze.',
    price: 29,
    category: 'main_courses',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADliEhv4RYshmjxgCm52Cl1QofcSZTqZeth1AAAZeHYLNJqXSoa2m2LxSD_vOJiqXUqRM3Tg1cw-mMwQg0cTLgDLOvJR95MSm1ZMbYMkrf6G0m2fFgSsLap4ebnbS-hOEpvaplQimHK7yMVux2AXqzV39j0M4Ck6fdw6iWsqoduD8dk6BpGOBwM9KLG3CR2G1vOb2AdCFAdO31P-xA1EgtUbjNC8iNhNLSsWpkZ1fAg32vslqQuEz2Kz5T5-bqNqeOVJZ4iHoO-L0',
    spicyLevel: 1,
    isVegetarian: true,
    allergens: ['Dairy', 'Gluten', 'Nuts'],
    chefSpecial: false
  },

  // Desserts
  {
    id: 'rasmalai',
    name: 'Rasmalai',
    description: 'Saffron-infused thick milk sponge dumplings dusted with fine Persian pistachio powder.',
    price: 16,
    category: 'desserts',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJI-PARLkkuQzwTMco6bETMMhC5RC0JITkQ_DBm8cnG9LI_zEyil9GyS9LumzYjZMr4mrKnkRGTLQQl51-wILRZ1PQuxys6bJ1YklCFfn2zpt9lvbJITWSQVK7bTVZE8cfs63gaRh3x0GfNjtM0IEpDXCL4IDk7EkUAYaEqiRpH0ehjCy5wjk0zS0rxREuBF7_73cA-mnqc0WajlWMGtG_6u_ztmoqcYd7fe4oYzEff6KtmZLrJoWlAccfj2t1ki3TEmA_zzz755Q',
    spicyLevel: 0,
    isVegetarian: true,
    isGlutenFree: true,
    allergens: ['Dairy', 'Nuts'],
    chefSpecial: false
  },
  {
    id: 'rose-panna-cotta',
    name: 'Pistachio Rose Panna Cotta',
    description: 'Velvety cream layered with Kannauj rose syrup, almond sponge crumbs and shimmering silver leaf.',
    price: 15,
    category: 'desserts',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwMfjmCxRc-Gwhg-CH_ffooUMKcazaRCu0B7LwkITe9uigeFm51IEG-SKH3VUE4hjGy-BImELCAHRhio2jEtrSN9By0n05ng5X-9xwcLxFsubbwgdfhi1ip2_X-Os6Xkq0jyPPzffP0LmcGYM1IyOhwvMWQJFmHjPtV5UxjGO0WSBx-8UDo-QvFlJwaTgY-AwA3rqJSWVk3tdLnXo_ezcdL8UG9SkMw7JHThLUkITGDlIz0CQ3u9FWvh0U-w9CUnkCFrl0n-esqLc',
    spicyLevel: 0,
    isVegetarian: true,
    allergens: ['Dairy', 'Nuts'],
    chefSpecial: true
  },

  // Drinks / In-app enhancements
  {
    id: 'mango-lassi',
    name: 'Mango Lassi Royale',
    description: 'Rich Alphonso mango nectar pulp blended with homemade yogurt, green cardamom, and pure saffron threads.',
    price: 10,
    category: 'drinks',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBsvgNY-GuparuGugD6dP65wWca12Nxnv-wp-3V-XeRmVM9l1xmuQVH-09vCmlz6IR2C9OjOrviiOOMnN8ULcboiqRK3J0iggkLjQzqjgAeL9AskwVTWtyPRsa3B8RDDKQeFL--tk7zEXdI6j6UthJixoJB1odkWpH8JjH_bXmDtVoUFSfzmlOFH8ipm3kWEcdf-zAu2IeaoNn93oA27VCcfs-RFsldxIcJcslZjgyrLuhn4xaLQymArFcifjL422QPMwgkkEStjT0',
    spicyLevel: 0,
    isVegetarian: true,
    isGlutenFree: true,
    allergens: ['Dairy'],
    chefSpecial: false
  },
  {
    id: 'tamarind-old-fashioned',
    name: 'Tamarind Smoked Tonic',
    description: 'An elegant zero-alcohol highball infused with charred tamarind shell, wood smoke, and orange zest.',
    price: 12,
    category: 'drinks',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYL7RUow3YfdWmwEMmcMWWMcZCNEw4GCWNPT8xYFI8x4Y6oB4Ucfd0bX2RkSpacILfwvn24L2W2eol9TGZoBTXYkWJbtNzEuRM1IxdstsFNTPFZW8Ex-mbOQNQyYsah3DZ-KAkHoMn4NRO0dWKZVP31ZbV7umBqpOZm4P7Tbm95DY0fJSMlJ3J8Mt5mS_-W2JLMKA-Tr4uW5mXlYi4QJRkSwfX0wCWY9KvV9VQhpM6mSwlnxAebVnLsCp32Xp__GVNz0iTBoeEuKs',
    spicyLevel: 0,
    isVegetarian: true,
    isGlutenFree: true,
    allergens: [],
    chefSpecial: true
  }
];

export const CHEF_PROFILES = [
  {
    name: 'Chef Vikram Roy',
    role: 'Executive Chef & Culinary Director',
    bio: 'With over two decades of fine culinary crafting between Mumbai, London, and Paris, Vikram reimaged Saffron & Sage’s signature flavors around a deconstructive philosophy that respects traditional Indian spice chemistry while utilizing contemporary French culinary architecture.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADliEhv4RYshmjxgCm52Cl1QofcSZTqZeth1AAAZeHYLNJqXSoa2m2LxSD_vOJiqXUqRM3Tg1cw-mMwQg0cTLgDLOvJR95MSm1ZMbYMkrf6G0m2fFgSsLap4ebnbS-hOEpvaplQimHK7yMVux2AXqzV39j0M4Ck6fdw6iWsqoduD8dk6BpGOBwM9KLG3CR2G1vOb2AdCFAdO31P-xA1EgtUbjNC8iNhNLSsWpkZ1fAg32vslqQuEz2Kz5T5-bqNqeOVJZ4iHoO-L0',
    awards: ['Culinary Innovator of the Year 2024', 'Former Michelin-Star Chef de Cuisine'],
    favoriteSpice: 'Green Cardamom (Sufaid Elaichi)'
  }
];

export const CULINARY_EXPERIENCES = [
  {
    id: 'chefs-table',
    title: "The Chef's Canvas Table",
    description: 'An intimate, immersive 8-course tasting menu hosted by Executive Chef Vikram Roy. Limited to six guests nightly, take a sensory voyage through historical dynasties of ancient India, paired with meticulously curated wines or zero-proof botanicals.',
    guestsPrice: '$150 per guest',
    timing: 'Every evening at 7:30 PM',
    features: ['8 dynamic courses', 'Live chef presentation', 'Personalized menu keepsake', 'Exclusive Sommelier pairings'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwMfjmCxRc-Gwhg-CH_ffooUMKcazaRCu0B7LwkITe9uigeFm51IEG-SKH3VUE4hjGy-BImELCAHRhio2jEtrSN9By0n05ng5X-9xwcLxFsubbwgdfhi1ip2_X-Os6Xkq0jyPPzffP0LmcGYM1IyOhwvMWQJFmHjPtV5UxjGO0WSBx-8UDo-QvFlJwaTgY-AwA3rqJSWVk3tdLnXo_ezcdL8UG9SkMw7JHThLUkITGDlIz0CQ3u9FWvh0U-w9CUnkCFrl0n-esqLc'
  },
  {
    id: 'private-dining',
    title: 'The Green Velvet Sanctuary',
    description: 'Host your personal celebrations or private executive dinners inside Saffron & Sages fully tailored dining hall. Seated underneath cascading warm glass light fixtures and surrounded by velvet panels, celebrate luxury hospitality.',
    guestsPrice: 'Inquire for Bespoke Pricing',
    timing: 'Available by advanced booking',
    features: ['Custom banquet options', 'Dedicated butler service', 'Acoustic control & privacy', 'Valet parking priority'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAG6szyGWWH2Pe82ZINZOODsVL-p633IjjKEXqryRQ3uM25rDPgPnJ4xJvV5WTZOunaXofUHfJDpwYKdWThq7PdE4AEXbjVGgv9fcQX_nMRWe8k61tV1tfGe1TdaEjlRxsIYwEQhj92g8yfcyvhcB_E4eEBo7inH856MeuipW24KWVRWGNhzIjCFAumzxBlPqCM9ypMu9J8BboFP4Ct8h18cWJOtoMkVv7PocOnYE1p52FpdEH8tf-JI5CrN7QWZOEZeCoZa_sP1g8'
  }
];

export const STORIES_GALLERY = [
  {
    title: 'Heritage Harvest',
    caption: 'Our whole cardamoms, star anise, and fragrant saffron are sourced from certified smallholders who sun-dry their harvest in organic soils.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYL7RUow3YfdWmwEMmcMWWMcZCNEw4GCWNPT8xYFI8x4Y6oB4Ucfd0bX2RkSpacILfwvn24L2W2eol9TGZoBTXYkWJbtNzEuRM1IxdstsFNTPFZW8Ex-mbOQNQyYsah3DZ-KAkHoMn4NRO0dWKZVP31ZbV7umBqpOZm4P7Tbm95DY0fJSMlJ3J8Mt5mS_-W2JLMKA-Tr4uW5mXlYi4QJRkSwfX0wCWY9KvV9VQhpM6mSwlnxAebVnLsCp32Xp__GVNz0iTBoeEuKs'
  },
  {
    title: 'The Grand Hall',
    caption: 'Designed with custom marble fixtures, luxury emerald green seating booths, and architectural brass pillars reflecting British-Colonial accents.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAG6szyGWWH2Pe82ZINZOODsVL-p633IjjKEXqryRQ3uM25rDPgPnJ4xJvV5WTZOunaXofUHfJDpwYKdWThq7PdE4AEXbjVGgv9fcQX_nMRWe8k61tV1tfGe1TdaEjlRxsIYwEQhj92g8yfcyvhcB_E4eEBo7inH856MeuipW24KWVRWGNhzIjCFAumzxBlPqCM9ypMu9J8BboFP4Ct8h18cWJOtoMkVv7PocOnYE1p52FpdEH8tf-JI5CrN7QWZOEZeCoZa_sP1g8'
  },
  {
    title: 'Tandoor Rituals',
    caption: 'Our signature Truffle Naan is hand-stretched and slapped onto walls of traditional clay ovens fired by cherrywood charcoal.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9JDYvPfwJ7rttpAWPbBdWFfwknoWxmhQknHntcsm-mqpzD4qbixHsWbFJhane_ao9B8IK0rSBOQGjWrfPACWwL3sJyGKLK0qSzErRcqMuEbyXgpT6Kvf-_LyHVRvJ7fLTHtUSRMSbnfUmN-YPIEsnbrKrvTuk1sIJNtzKrtJN0KnxVgBkoDXeMOpskBqsUQIDUl-3Omji16G7jIZfIiXwprlS08ouKc5iScjIinbULELp46aMi5DXpUdPMhtd1_qcE6Wrwq1uUQY'
  }
];
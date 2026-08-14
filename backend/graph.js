/**
 * graph.js
 * ------------------------------------------------------------------
 * Static "seed" road-network data for the Delivery Route Optimizer,
 * covering 100 well-known locations across Dhaka city (Uttara,
 * Mirpur, Gulshan, Banani, Dhanmondi, Motijheel, Old Dhaka,
 * Mohammadpur, Jatrabari, Savar and more).
 *
 * Each location now carries REAL GPS coordinates (lat/lng) so the
 * frontend can render an actual interactive map (OpenStreetMap via
 * Leaflet) instead of a stylised diagram.
 *
 * IMPORTANT - a note on accuracy:
 * The lat/lng values are real-world coordinates for each named area
 * (sourced from map data). The road TIME (minutes) and DISTANCE (km)
 * figures, however, are realistic ESTIMATES based on Dhaka geography
 * and a typical in-city average speed (~15-20 km/h, accounting for
 * traffic) - this app has no live traffic/routing API to pull exact
 * driving times from. Treat the network shape and locations as real,
 * and the time/cost numbers as a strong approximation for a course
 * project/demo - swap in real numbers any time via the Admin Panel
 * or by editing `rawEdges` below.
 *
 * This file is the seed data loaded once at server startup. Runtime
 * additions/edits/deletes made through the Admin Panel
 * (/api/admin/*) are stored in memory in store.js and layered on
 * top - see store.js for how the two are merged.
 * ------------------------------------------------------------------
 */

const nodes = [
  // ---- Uttara / Airport zone ----
  { id: "uttara-sector-3", name: "Uttara Sector 3", lat: 23.8654, lng: 90.3972 },
  { id: "uttara-sector-7", name: "Uttara Sector 7", lat: 23.8713, lng: 90.3972 },
  { id: "uttara-sector-10", name: "Uttara Sector 10", lat: 23.884, lng: 90.3884 },
  { id: "uttara-house-building", name: "Uttara House Building", lat: 23.8742, lng: 90.4007 },
  { id: "airport", name: "Hazrat Shahjalal Airport", lat: 23.8434, lng: 90.4029 },
  { id: "kurmitola", name: "Kurmitola", lat: 23.8494, lng: 90.4068 },
  { id: "khilkhet", name: "Khilkhet", lat: 23.8311, lng: 90.4243 },
  { id: "nikunja", name: "Nikunja", lat: 23.8319, lng: 90.4178 },
  { id: "abdullahpur", name: "Abdullahpur", lat: 23.879, lng: 90.399 },
  { id: "dakshinkhan", name: "Dakshinkhan", lat: 23.8519, lng: 90.4267 },

  // ---- Mirpur / Pallabi / ECB zone ----
  { id: "mirpur-12", name: "Mirpur-12", lat: 23.828, lng: 90.364 },
  { id: "mirpur-11", name: "Mirpur-11", lat: 23.8168, lng: 90.3675 },
  { id: "mirpur-10", name: "Mirpur-10", lat: 23.8064, lng: 90.3688 },
  { id: "mirpur-14", name: "Mirpur-14", lat: 23.7983, lng: 90.3876 },
  { id: "mirpur-dohs", name: "Mirpur DOHS", lat: 23.8365, lng: 90.3695 },
  { id: "alubdi", name: "Alubdi", lat: 23.8298, lng: 90.3525 },
  { id: "kochukhet", name: "Kochukhet", lat: 23.794, lng: 90.3901 },
  { id: "ecb-chattar", name: "ECB Chattar", lat: 23.8226, lng: 90.3934 },
  { id: "pallabi", name: "Pallabi", lat: 23.8283, lng: 90.3607 },
  { id: "kalshi", name: "Kalshi", lat: 23.8225, lng: 90.3743 },
  { id: "shah-ali", name: "Shah Ali", lat: 23.8037, lng: 90.3488 },
  { id: "rupnagar", name: "Rupnagar", lat: 23.8174, lng: 90.3601 },
  { id: "duaripara", name: "Duaripara", lat: 23.8261, lng: 90.3566 },
  { id: "bauniabadh", name: "Bauniabadh", lat: 23.8208, lng: 90.3807 },
  { id: "kafrul", name: "Kafrul", lat: 23.7896, lng: 90.3913 },

  // ---- Cantonment / Banani / Gulshan / Baridhara ----
  { id: "cantonment", name: "Dhaka Cantonment", lat: 23.8282, lng: 90.389 },
  { id: "banani", name: "Banani", lat: 23.7937, lng: 90.4066 },
  { id: "gulshan-1", name: "Gulshan 1", lat: 23.7821, lng: 90.4161 },
  { id: "gulshan-2", name: "Gulshan 2", lat: 23.7948, lng: 90.4143 },
  { id: "baridhara", name: "Baridhara", lat: 23.7999, lng: 90.4208 },
  { id: "bashundhara-ra", name: "Bashundhara R/A", lat: 23.8191, lng: 90.4526 },
  { id: "mohakhali", name: "Mohakhali", lat: 23.7778, lng: 90.4057 },
  { id: "niketan", name: "Niketan", lat: 23.7732, lng: 90.4107 },
  { id: "tejgaon", name: "Tejgaon", lat: 23.7598, lng: 90.3913 },
  { id: "badda", name: "Badda", lat: 23.7805, lng: 90.4267 },

  // ---- Dhanmondi / Mohammadpur / New Market / Panthapath ----
  { id: "dhanmondi-27", name: "Dhanmondi 27", lat: 23.75, lng: 90.375 },
  { id: "dhanmondi-2", name: "Dhanmondi 2", lat: 23.742, lng: 90.3765 },
  { id: "mohammadpur", name: "Mohammadpur", lat: 23.7662, lng: 90.3589 },
  { id: "shyamoli", name: "Shyamoli", lat: 23.771, lng: 90.3639 },
  { id: "adabor", name: "Adabor", lat: 23.7733, lng: 90.3548 },
  { id: "kalyanpur", name: "Kalyanpur", lat: 23.7822, lng: 90.3595 },
  { id: "new-market", name: "New Market", lat: 23.7332, lng: 90.3838 },
  { id: "panthapath", name: "Panthapath", lat: 23.7517, lng: 90.3857 },
  { id: "farmgate", name: "Farmgate", lat: 23.7561, lng: 90.3872 },
  { id: "kawran-bazar", name: "Kawran Bazar", lat: 23.7516, lng: 90.3943 },
  { id: "science-lab", name: "Science Lab", lat: 23.739, lng: 90.3846 },
  { id: "jhigatola", name: "Jhigatola", lat: 23.7409, lng: 90.3706 },
  { id: "rayer-bazar", name: "Rayer Bazar", lat: 23.7435, lng: 90.3619 },
  { id: "shukrabad", name: "Shukrabad", lat: 23.746, lng: 90.3785 },

  // ---- Motijheel / Old Dhaka / Central ----
  { id: "motijheel", name: "Motijheel", lat: 23.7331, lng: 90.4172 },
  { id: "gulistan", name: "Gulistan", lat: 23.7255, lng: 90.4106 },
  { id: "paltan", name: "Paltan", lat: 23.7333, lng: 90.4113 },
  { id: "bijoy-sarani", name: "Bijoy Sarani", lat: 23.7581, lng: 90.3894 },
  { id: "shahbagh", name: "Shahbagh", lat: 23.7383, lng: 90.395 },
  { id: "ramna", name: "Ramna", lat: 23.7365, lng: 90.4004 },
  { id: "chankharpul", name: "Chankharpul", lat: 23.7218, lng: 90.4022 },
  { id: "lalbagh", name: "Lalbagh", lat: 23.7188, lng: 90.3881 },
  { id: "azimpur", name: "Azimpur", lat: 23.728, lng: 90.3838 },
  { id: "sadarghat", name: "Sadarghat", lat: 23.7079, lng: 90.4076 },
  { id: "chawkbazar", name: "Chawkbazar", lat: 23.7147, lng: 90.3947 },
  { id: "old-dhaka-tanti-bazar", name: "Tanti Bazar", lat: 23.7101, lng: 90.4076 },
  { id: "wari", name: "Wari", lat: 23.7169, lng: 90.4188 },
  { id: "gendaria", name: "Gendaria", lat: 23.7089, lng: 90.4247 },
  { id: "kotwali", name: "Kotwali", lat: 23.7107, lng: 90.4074 },
  { id: "bangshal", name: "Bangshal", lat: 23.7106, lng: 90.4092 },

  // ---- Jatrabari / Sayedabad / Demra / South-east ----
  { id: "jatrabari", name: "Jatrabari", lat: 23.7104, lng: 90.437 },
  { id: "sayedabad", name: "Sayedabad", lat: 23.7218, lng: 90.427 },
  { id: "demra", name: "Demra", lat: 23.7113, lng: 90.465 },
  { id: "kadamtali", name: "Kadamtali", lat: 23.7027, lng: 90.4359 },
  { id: "shonir-akhra", name: "Shonir Akhra", lat: 23.6944, lng: 90.4351 },
  { id: "manda", name: "Manda", lat: 23.7086, lng: 90.4237 },
  { id: "goran", name: "Goran", lat: 23.7492, lng: 90.4189 },
  { id: "malibagh", name: "Malibagh", lat: 23.7461, lng: 90.411 },
  { id: "rampura", name: "Rampura", lat: 23.758, lng: 90.426 },
  { id: "khilgaon", name: "Khilgaon", lat: 23.7442, lng: 90.4266 },
  { id: "basabo", name: "Basabo", lat: 23.7311, lng: 90.4291 },
  { id: "mugda", name: "Mugda", lat: 23.7275, lng: 90.4227 },

  // ---- Hatirjheel belt ----
  { id: "hatirjheel", name: "Hatirjheel", lat: 23.7523, lng: 90.4088 },
  { id: "moghbazar", name: "Moghbazar", lat: 23.7469, lng: 90.4064 },
  { id: "eskaton", name: "Eskaton", lat: 23.746, lng: 90.4008 },
  { id: "kakrail", name: "Kakrail", lat: 23.7376, lng: 90.4085 },
  { id: "shantinagar", name: "Shantinagar", lat: 23.7423, lng: 90.4148 },
  { id: "segunbagicha", name: "Segunbagicha", lat: 23.7346, lng: 90.4155 },

  // ---- Savar / Ashulia / Western outskirts ----
  { id: "gabtoli", name: "Gabtoli", lat: 23.7825, lng: 90.3436 },
  { id: "aminbazar", name: "Aminbazar", lat: 23.7877, lng: 90.32 },
  { id: "savar", name: "Savar", lat: 23.8583, lng: 90.2667 },
  { id: "ashulia", name: "Ashulia", lat: 23.901, lng: 90.3242 },
  { id: "hemayetpur", name: "Hemayetpur", lat: 23.7726, lng: 90.2984 },
  { id: "keraniganj", name: "Keraniganj", lat: 23.6969, lng: 90.3835 },

  // ---- Purbachal / Eastern belt / Tongi ----
  { id: "purbachal", name: "Purbachal", lat: 23.81, lng: 90.49 },
  { id: "tongi", name: "Tongi", lat: 23.8916, lng: 90.4025 },
  { id: "gazipura", name: "Gazipura Chowrasta", lat: 23.9999, lng: 90.4203 },
  { id: "vatara", name: "Vatara", lat: 23.8083, lng: 90.4535 },
  { id: "kuril", name: "Kuril", lat: 23.8237, lng: 90.427 },
  { id: "aftab-nagar", name: "Aftab Nagar", lat: 23.7654, lng: 90.4262 },

  // ---- Mirpur extended + Agargaon / Sher-e-Bangla ----
  { id: "agargaon", name: "Agargaon", lat: 23.7779, lng: 90.3773 },
  { id: "sher-e-bangla-nagar", name: "Sher-e-Bangla Nagar", lat: 23.7627, lng: 90.3776 },
  { id: "taltola", name: "Taltola", lat: 23.7736, lng: 90.3629 },
  { id: "monipur", name: "Monipur", lat: 23.8126, lng: 90.3672 },
  { id: "senpara-parbata", name: "Senpara Parbata", lat: 23.8075, lng: 90.3696 },
];

// [fromId, toId, timeMinutes, distanceKm]
// Time assumes typical Dhaka in-city traffic speed (~15-20 km/h average);
// fuel cost (Taka) is derived automatically as ~7 Taka per km for a bike.
const rawEdges = [
  // Uttara / Airport cluster
  ["uttara-sector-3", "uttara-sector-7", 8, 2.2],
  ["uttara-sector-7", "uttara-sector-10", 7, 1.9],
  ["uttara-sector-10", "uttara-house-building", 5, 1.2],
  ["uttara-sector-3", "abdullahpur", 6, 1.6],
  ["abdullahpur", "airport", 12, 3.8],
  ["airport", "kurmitola", 9, 2.6],
  ["kurmitola", "uttara-sector-7", 8, 2.1],
  ["uttara-sector-10", "khilkhet", 10, 3.0],
  ["khilkhet", "nikunja", 7, 1.8],
  ["khilkhet", "dakshinkhan", 9, 2.4],
  ["dakshinkhan", "abdullahpur", 8, 2.2],
  ["nikunja", "kuril", 8, 2.3],
  ["abdullahpur", "tongi", 10, 3.5],
  ["tongi", "gazipura", 8, 2.9],

  // Mirpur cluster
  ["mirpur-12", "mirpur-11", 7, 1.9],
  ["mirpur-11", "mirpur-10", 8, 2.1],
  ["mirpur-10", "mirpur-14", 8, 2.0],
  ["mirpur-12", "mirpur-dohs", 6, 1.5],
  ["mirpur-12", "alubdi", 9, 2.4],
  ["mirpur-dohs", "alubdi", 12, 3.2],
  ["mirpur-14", "kochukhet", 9, 2.5],
  ["mirpur-12", "ecb-chattar", 10, 2.8],
  ["ecb-chattar", "kurmitola", 9, 2.7],
  ["mirpur-11", "pallabi", 6, 1.4],
  ["pallabi", "kalshi", 9, 2.6],
  ["mirpur-12", "kalshi", 8, 2.2],
  ["mirpur-11", "shah-ali", 8, 2.0],
  ["shah-ali", "rupnagar", 7, 1.7],
  ["rupnagar", "mirpur-dohs", 6, 1.6],
  ["mirpur-12", "duaripara", 5, 1.3],
  ["duaripara", "kalshi", 6, 1.5],
  ["shah-ali", "bauniabadh", 9, 2.3],
  ["bauniabadh", "gabtoli", 10, 2.9],
  ["mirpur-10", "kafrul", 9, 2.4],
  ["kafrul", "cantonment", 10, 2.8],
  ["mirpur-14", "kafrul", 7, 1.8],

  // Cantonment / Banani / Gulshan / Baridhara
  ["kochukhet", "cantonment", 8, 2.3],
  ["cantonment", "banani", 10, 3.1],
  ["banani", "gulshan-1", 8, 2.2],
  ["banani", "gulshan-2", 7, 2.0],
  ["gulshan-1", "gulshan-2", 6, 1.5],
  ["gulshan-2", "baridhara", 8, 2.3],
  ["baridhara", "bashundhara-ra", 9, 2.7],
  ["bashundhara-ra", "kuril", 8, 2.4],
  ["kuril", "khilkhet", 9, 2.6],
  ["banani", "mohakhali", 8, 2.1],
  ["mohakhali", "tejgaon", 8, 2.0],
  ["gulshan-1", "niketan", 7, 1.8],
  ["niketan", "badda", 8, 2.2],
  ["badda", "bashundhara-ra", 9, 2.5],
  ["baridhara", "vatara", 9, 2.6],
  ["vatara", "purbachal", 14, 4.6],
  ["badda", "aftab-nagar", 6, 1.6],

  // Dhanmondi / Mohammadpur / New Market
  ["mohammadpur", "shyamoli", 8, 2.1],
  ["shyamoli", "kalyanpur", 7, 1.9],
  ["kalyanpur", "gabtoli", 9, 2.5],
  ["mohammadpur", "adabor", 6, 1.5],
  ["adabor", "shyamoli", 6, 1.4],
  ["mohammadpur", "dhanmondi-27", 9, 2.4],
  ["dhanmondi-27", "dhanmondi-2", 6, 1.5],
  ["dhanmondi-2", "science-lab", 6, 1.4],
  ["science-lab", "new-market", 6, 1.5],
  ["dhanmondi-27", "jhigatola", 6, 1.4],
  ["jhigatola", "rayer-bazar", 7, 1.7],
  ["rayer-bazar", "mohammadpur", 8, 2.0],
  ["dhanmondi-2", "shukrabad", 5, 1.2],
  ["shukrabad", "panthapath", 6, 1.4],
  ["panthapath", "farmgate", 7, 1.7],
  ["farmgate", "kawran-bazar", 6, 1.4],
  ["kawran-bazar", "tejgaon", 7, 1.8],
  ["farmgate", "bijoy-sarani", 6, 1.5],
  ["bijoy-sarani", "mohakhali", 8, 2.1],
  ["kalyanpur", "agargaon", 8, 2.1],
  ["agargaon", "sher-e-bangla-nagar", 6, 1.5],
  ["sher-e-bangla-nagar", "farmgate", 8, 2.0],
  ["agargaon", "taltola", 6, 1.4],
  ["taltola", "shyamoli", 6, 1.5],
  ["mirpur-10", "agargaon", 10, 2.7],
  ["mirpur-11", "monipur", 6, 1.5],
  ["monipur", "senpara-parbata", 5, 1.2],
  ["senpara-parbata", "mirpur-10", 6, 1.4],

  // Central / Old Dhaka
  ["new-market", "azimpur", 6, 1.5],
  ["azimpur", "lalbagh", 7, 1.7],
  ["lalbagh", "chawkbazar", 6, 1.4],
  ["chawkbazar", "sadarghat", 7, 1.6],
  ["chawkbazar", "old-dhaka-tanti-bazar", 6, 1.3],
  ["old-dhaka-tanti-bazar", "bangshal", 5, 1.1],
  ["bangshal", "kotwali", 5, 1.1],
  ["kotwali", "wari", 6, 1.4],
  ["wari", "gendaria", 7, 1.6],
  ["azimpur", "chankharpul", 6, 1.3],
  ["chankharpul", "ramna", 6, 1.4],
  ["ramna", "shahbagh", 5, 1.2],
  ["shahbagh", "new-market", 5, 1.1],
  ["shahbagh", "science-lab", 6, 1.3],
  ["ramna", "paltan", 6, 1.5],
  ["paltan", "motijheel", 6, 1.4],
  ["motijheel", "gulistan", 5, 1.1],
  ["gulistan", "kotwali", 6, 1.3],
  ["paltan", "kakrail", 5, 1.1],
  ["kakrail", "shantinagar", 5, 1.2],
  ["shantinagar", "segunbagicha", 5, 1.1],
  ["segunbagicha", "motijheel", 6, 1.4],
  ["kakrail", "eskaton", 5, 1.2],
  ["eskaton", "moghbazar", 5, 1.1],
  ["moghbazar", "hatirjheel", 6, 1.4],
  ["hatirjheel", "rampura", 6, 1.5],
  ["hatirjheel", "malibagh", 5, 1.2],
  ["malibagh", "khilgaon", 6, 1.4],
  ["khilgaon", "basabo", 5, 1.2],
  ["basabo", "mugda", 6, 1.3],
  ["mugda", "manda", 7, 1.6],
  ["goran", "malibagh", 5, 1.1],
  ["goran", "moghbazar", 5, 1.2],
  ["rampura", "badda", 7, 1.8],

  // Jatrabari / Sayedabad / Demra / South-east
  ["motijheel", "sayedabad", 9, 2.3],
  ["sayedabad", "jatrabari", 7, 1.7],
  ["jatrabari", "kadamtali", 6, 1.5],
  ["kadamtali", "shonir-akhra", 6, 1.4],
  ["shonir-akhra", "demra", 9, 2.4],
  ["shonir-akhra", "manda", 6, 1.4],
  ["jatrabari", "gendaria", 8, 2.0],
  ["gendaria", "sadarghat", 8, 2.1],

  // Savar / Ashulia / western outskirts
  ["gabtoli", "aminbazar", 8, 2.4],
  ["aminbazar", "savar", 18, 7.5],
  ["savar", "ashulia", 15, 6.8],
  ["aminbazar", "hemayetpur", 10, 3.6],
  ["hemayetpur", "keraniganj", 20, 8.2],
  ["gabtoli", "keraniganj", 22, 8.9],
  ["keraniganj", "sadarghat", 15, 4.5],

  // Purbachal / eastern belt
  ["purbachal", "bashundhara-ra", 15, 5.1],
  ["purbachal", "kuril", 16, 5.4],
];

const edges = rawEdges.map(([from, to, time, distanceKm]) => ({
  from,
  to,
  time,
  distanceKm,
  // ~7 Taka/km approximates bike fuel cost - kept for backward
  // compatibility with the original "fuel cost" feature.
  money: Math.round(distanceKm * 7),
}));

module.exports = { nodes, edges, rawEdges };

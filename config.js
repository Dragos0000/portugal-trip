/* ═══════════════════════════════════════════════════════════════════
   PORTUGAL OR BUST — config.js
   Edit the dates below, then everything updates automatically
   ═══════════════════════════════════════════════════════════════════ */

const CONFIG = {
  // Date/time when the crew arrives in Lisbon (airport touchdown)
  // Format: "YYYY-MM-DDTHH:MM:SS"  (local time of LISBON, UTC+0/+1)
  arrivalDateTime: "2026-03-12T16:00:00",

  // Date/time when the motorcycle trip actually starts (first day riding)
  tripStartDateTime: "2026-03-13T10:00:00",

  // Rider details — swap names, cities, bikes, flag emoji
  riders: [
    {
      name:   "Dragos",
      nickname: "Fragile Shoulders",
      origin: "Manchester, UK",
      flag:   "🇬🇧",
      bike:   "KTM 890",
      photo:  "avatars/dragos.jpg"
    },
    {
      name:   "Laurentiu",
      nickname: "Birchy",
      origin: "Amsterdam, NL",
      flag:   "🇳🇱",
      bike:   "KTM 890 Adventure R",
      photo:  "avatars/laurentiu.jpg"
    },
    {
      name:   "Ion",
      nickname: "Jerry Can",
      origin: "Bucharest, RO",
      flag:   "🇷🇴",
      bike:   "KTM 1290 Adventure R",
      photo:  "avatars/ion.jpg"
    }
  ]
};

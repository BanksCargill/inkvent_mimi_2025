const INK_DATA = [
  {
    "day": 1,
    "name": "Celestial Skies",
    "type": "Shimmer",
    "description": "Deep teal-blue shimmer ink, often compared to a slightly bluer Emerald of Chivor. The sparkle really pops on good paper and in broader nibs.",
    "image": "images/01-Celestial-Skies.png"
  },
  {
    "day": 2,
    "name": "Energy",
    "type": "Sheen",
    "description": "Dark navy / indigo sheening ink. On the right paper it shows strong, dramatic sheen over a midnight-blue base.",
    "image": "images/02-Energy.png"
  },
  {
    "day": 3,
    "name": "Carousel",
    "type": "Pigment",
    "description": "Warm red-brown / sienna pigmented ink. Cozy \u201ccarnival caramel\u201d vibes; more water-resistant than standard dye inks but may need a bit more cleaning care.",
    "image": "images/03-Carousel.png"
  },
  {
    "day": 4,
    "name": "Smoky Tobacco",
    "type": "Scented",
    "description": "Tobacco-inspired scented ink, generally swatched as a warm, smoky brown. The main appeal is the scent and the cozy, autumnal character.",
    "image": "images/04-Smoky-Tobacco.png"
  },
  {
    "day": 5,
    "name": "Marie Rose",
    "type": "Standard",
    "description": "Standard rose-pink ink, often described as a soft vintage or dusty rose. No shimmer or sheen\u2014just a gentle, romantic pink.",
    "image": "images/05-Marie-Rose.png"
  },
  {
    "day": 6,
    "name": "Fir & Fog",
    "type": "Shimmer",
    "description": "Cool slate-grey base with shimmer. A moody, misty grey that sparkles subtly\u2014great for wintry or atmospheric writing without being too loud.",
    "image": "images/06-Fir-and-Fog.png"
  },
  {
    "day": 7,
    "name": "Blush",
    "type": "Standard",
    "description": "Soft blush-pink standard ink. Light, sweet, and understated\u2014nice for gentle notes or highlighting, without special effects.",
    "image": "images/07-Blush.png"
  },
  {
    "day": 8,
    "name": "Dreamcatcher",
    "type": "Extreme Sheen",
    "description": "Extreme-sheen ink designed for showy swabs and broad nibs. The base and sheen colours vary by paper, but expect bold, high-contrast sheen.",
    "image": "images/08-Dreamcatcher.png"
  },
  {
    "day": 9,
    "name": "Bittersweet",
    "type": "Standard",
    "description": "Warm-toned standard ink, usually seen in the orange-red / red-brown family. A more restrained everyday colour compared to the special-effects inks.",
    "image": "images/09-Bittersweet.png"
  },
  {
    "day": 10,
    "name": "Nostalgia",
    "type": "Chameleon",
    "description": "Chameleon ink with multitone, shifting effects when it pools or is viewed at different angles. A favourite among the \u201ccolour-shifting\u201d inks in the set.",
    "image": "images/10-Nostalgia.png"
  },
  {
    "day": 11,
    "name": "Brrr!",
    "type": "Pigment Shimmer",
    "description": "Cool medium / icy-blue pigmented shimmer ink. Combines extra water resistance with sparkling particles for a distinctly wintry look.",
    "image": "images/11-Brrr.png"
  },
  {
    "day": 12,
    "name": "Bubbly",
    "type": "Shimmer",
    "description": "Festive, bubbly-themed shimmer ink. The sparkle gives it a champagne / celebration vibe, perfect for party invites or New Year notes.",
    "image": "images/12-Bubbly.png"
  },
  {
    "day": 13,
    "name": "Molten Basalt",
    "type": "Standard (but definitely sheens)",
    "description": "Very dark navy / blue-black ink officially classified as \u201cStandard,\u201d but many users see clear sheen on good paper. Feels like volcanic rock with a hidden molten glow.",
    "image": "images/13-Molten-Basalt.png"
  },
  {
    "day": 14,
    "name": "Mittens",
    "type": "Pigment",
    "description": "Pigmented ink with a cozy, wintery character. Often used as a practical, more permanent everyday ink with a snug \u201cmittens and mugs\u201d vibe.",
    "image": "images/14-Mittens.png"
  },
  {
    "day": 15,
    "name": "Frostbite",
    "type": "Shimmer",
    "description": "Wintry shimmer ink with a cold, frost-inspired tone. The sparkling particles give writing an icy, snow-glint effect.",
    "image": "images/15-Frostbite.png"
  },
  {
    "day": 16,
    "name": "Ruby Taffeta",
    "type": "Chameleon",
    "description": "Ruby-red chameleon ink with shifting undertones. Think jewel-like red fabric catching the light, with multicolour effects in pooled areas.",
    "image": "images/16-Ruby-Taffeta.png"
  },
  {
    "day": 17,
    "name": "Gala",
    "type": "Standard",
    "description": "Festive standard ink named for an evening gala. Swatches lean toward a rich, celebratory tone suited to invitations and special-occasion writing.",
    "image": "images/17-Gala.png"
  },
  {
    "day": 18,
    "name": "Laurel",
    "type": "Extreme Sheen",
    "description": "Very dark slate / near-black base with strong extreme sheen. On good paper it throws a vivid, often magenta-ish sheen over the deep ground.",
    "image": "images/18-Laurel.png"
  },
  {
    "day": 19,
    "name": "Overcast",
    "type": "Standard",
    "description": "Blue-teal grey reminiscent of a stormy sky. A moody standard ink\u2014atmospheric without shimmer or sheen, great for journaling.",
    "image": "images/19-Overcast.png"
  },
  {
    "day": 20,
    "name": "Ambience",
    "type": "Chameleon",
    "description": "Warm coppery red-orange chameleon ink. Multiple undertones over a cozy copper / sienna base give a candlelit, ambient glow.",
    "image": "images/20-Ambience.png"
  },
  {
    "day": 21,
    "name": "Chaos",
    "type": "Extreme Sheen",
    "description": "Bold extreme-sheen ink with dramatic contrast between base and sheen, often compared to modern dark purple/blue sheeners. Made for big, chaotic swabs.",
    "image": "images/21-Chaos.png"
  },
  {
    "day": 22,
    "name": "Pineapple Spritz",
    "type": "Pigment Chameleon",
    "description": "Golden yellow / pineapple-juice pigmented chameleon ink. Tropical and bright, with shifting tones and improved water resistance from the pigment base.",
    "image": "images/22-Pineapple-Spritz.png"
  },
  {
    "day": 23,
    "name": "Let it Snow",
    "type": "Chameleon",
    "description": "Frosty, winter-themed chameleon ink. The multitone effect in pooled areas evokes snowfall and icy reflections.",
    "image": "images/23-Let-it-Snow.png"
  },
  {
    "day": 24,
    "name": "Antler",
    "type": "Pigment",
    "description": "Earthy antler-inspired brown/grey pigmented ink. Natural, understated, and more durable\u2014great for outdoorsy notes and field books.",
    "image": "images/24-Antler.png"
  },
  {
    "day": 25,
    "name": "Myrr the Merrier",
    "type": "Shimmer & Sheen",
    "description": "Rich, myrrh-resin-inspired ink with both shimmer and sheen. Dark, incense-like base colour with sparkling particles and a noticeable sheen on good paper.",
    "image": "images/25-Myrrh-the-Merrier.png"
  }
];

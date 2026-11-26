window.TRIPS_DATA = [
  {
    id: "singapore-2026",
    title: "Our Singapore Trip",
    subtitle: "Five unforgettable days together — waterfalls, Universal thrills, BTS 'ARIRANG', Christmas markets, and Marina Bay nights with Em Bé.",
    country: "Singapore",
    startDate: "2026-12-18",
    endDate: "2026-12-22",
    dateLabel: "Dec 18 – Dec 22, 2026 · 5 Days / 4 Nights",
    coverImage: "assets/images/places/mbs-skyline.webp",
    flights: [
      {
        direction: "Flying There · Fri, Dec 18, 2026",
        airline: "Singapore Airlines · SQ 177",
        route: "SGN (Terminal 2) → SIN (Changi)",
        depart: "12:10 PM (Ho Chi Minh City)",
        arrive: "3:30 PM (Singapore · SGT)",
        duration: "2h 20m · Seats 46A & 46B",
        details: "Side-by-side seats 46A & 46B · 7 kg carry-on + 30 kg checked bag each · Arrival terminal updates on airline app"
      },
      {
        direction: "Flying Home · Tue, Dec 22, 2026",
        airline: "Singapore Airlines · SQ 186",
        route: "SIN (Terminal 2) → SGN (Terminal 2)",
        depart: "5:30 PM (Singapore · SGT)",
        arrive: "6:40 PM (Ho Chi Minh City)",
        duration: "2h 10m · Economy",
        details: "7 kg carry-on + 25 kg checked bag each · I'll get us to Changi Terminal 2 around 2:30 PM"
      }
    ],
    hotel: {
      name: "Grand Park City Hall",
      address: "10 Coleman Street, Singapore 179809",
      checkIn: "Fri, Dec 18, 2026 · 3:00 PM onwards",
      checkOut: "Tue, Dec 22, 2026 · by 12:00 PM",
      room: "Our cozy home base in the Civic District — steps from Fort Canning, City Hall MRT & the river",
      photo: "assets/images/places/grand-park.webp",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Grand+Park+City+Hall+Singapore+10+Coleman+Street"
    },
    days: [
      {
        dayNumber: 1,
        date: "2026-12-18",
        shortLabel: "Day 1 · Dec 18",
        title: "Landing in Singapore & Christmas Lights",
        theme: "Jewel Waterfall · BTS Showcase · Fort Canning Christmas Market",
        pace: "Easy First Evening",
        summary: "Our very first afternoon flying together into Singapore! We'll explore Jewel's glowing waterfall & Pokémon holiday village, catch the 8:00 PM BTS Rain Vortex show, drop our bags at our hotel, and wander through Fort Canning's magical World Christmas Market if Em Bé still wants a cozy night walk.",
        stops: [
          {
            id: "d1-flight",
            time: "12:10 PM – 3:30 PM",
            title: "Our Flight Together · SQ 177 (SGN → SIN)",
            placeName: "Singapore Changi Airport",
            area: "Singapore Airlines · Seats 46A & 46B",
            badge: "Flight · 2h 20m",
            badgeType: "flight",
            description: "We take off from Ho Chi Minh City Terminal 2 at 12:10 PM sitting right next to each other (46A & 46B) and land at Changi at 3:30 PM Singapore time. After clearing immigration and picking up our suitcases, we walk straight into Jewel.",
            highlights: [
              "I'll have both our SG Arrival Cards saved ahead of time so immigration stays super smooth.",
              "T1 connects directly to Jewel L1; T2/T3 connect via easy air-conditioned link bridges."
            ],
            tips: [
              "Let's grab eSIM signal right as we land and keep our bags close while taking our first Singapore photos."
            ],
            photo: "assets/images/places/jewel.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Singapore+Changi+Airport",
            poseKey: null
          },
          {
            id: "d1-jewel",
            time: "4:45 PM – 8:20 PM",
            title: "Jewel Changi · Rain Vortex, PokéXciting & BTS Showcase",
            placeName: "Jewel Changi Airport",
            area: "Forest Valley L1–L4 & Changi Festive Village",
            badge: "BTS Show · 8:00 PM",
            badgeType: "bts",
            description: "Welcome to Singapore, Em Bé! Inside Jewel we'll see the 40-metre indoor HSBC Rain Vortex, the 16-metre UNIQLO Christmas Tree, PokéXciting 30th Anniversary Pikachu displays, and the BTS Welcome installation on Level 4 — then have dinner before watching the 8:00 PM BTS Light & Music Showcase and 8:05 PM 'Let It Snow!' snowfall.",
            highlights: [
              "4:45–6:15 PM: Forest Valley waterfall photos across Levels 1–3 & Level 4 BTS Welcome spot.",
              "6:15–7:25 PM: Warm dinner inside Jewel before claiming a great rail spot.",
              "8:00 PM: Official BTS THE CITY ARIRANG Light & Music Showcase on the waterfall.",
              "8:05 PM: 'Let It Snow!' magical indoor snowfall right after the show."
            ],
            tips: [
              "If Em Bé is tired from the flight, we'll snap a few quick photos and head straight to rest at our hotel instead of waiting until 8:00 PM."
            ],
            photo: "assets/images/places/jewel.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Jewel+Changi+Airport+HSBC+Rain+Vortex",
            poseKey: "jewel"
          },
          {
            id: "d1-hotel",
            time: "8:30 PM – 9:30 PM",
            title: "Check-In at Our Hotel · Grand Park City Hall",
            placeName: "Grand Park City Hall",
            area: "10 Coleman Street · Civic District",
            badge: "Our Stay",
            badgeType: "stay",
            description: "A quick 30-minute Grab ride brings us to Grand Park City Hall — right in the prettiest heritage corner of Singapore, within walking distance of Fort Canning, National Museum, and Clarke Quay.",
            highlights: [
              "Settle in, unpack Em Bé's Universal outfits for tomorrow, and charge our phones & power banks."
            ],
            tips: [
              "Both City Hall MRT and Fort Canning Park are only minutes from our lobby."
            ],
            photo: "assets/images/places/grand-park.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Grand+Park+City+Hall+Singapore",
            poseKey: null
          },
          {
            id: "d1-xmas-market",
            time: "9:30 PM – 10:45 PM",
            title: "World Christmas Market · A Christmas Story at Fort Canning",
            placeName: "World Christmas Market · Fort Canning Park",
            area: "Fort Canning Park · 7 min walk from our hotel",
            badge: "New 2026 Xmas Market",
            badgeType: "highlight",
            description: "New for December 2026 and right next to our hotel! Free entry until 11:00 PM — we can stroll under twinkling fairy lights around a towering 38-foot real Christmas tree at The Piazza, browse cozy artisan stalls on The Story Terrace, and share warm festive treats at The Merry Grounds.",
            highlights: [
              "38-foot real Christmas tree centerpiece with glowing festive photo spots.",
              "Open Fri–Sun until 11:00 PM (Dec 10–Jan 3) with zero ticket needed."
            ],
            tips: [
              "If we prefer riverside drinks/walk instead, Clarke Quay & Read Bridge are also just 10 minutes away!"
            ],
            photo: "assets/images/places/fort-canning-xmas.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Fort+Canning+Park+Car+Park+C+Singapore",
            poseKey: "clarke"
          }
        ]
      },
      {
        dayNumber: 2,
        date: "2026-12-19",
        shortLabel: "Day 2 · Dec 19",
        title: "Universal Studios Singapore Day",
        theme: "A Universal Christmas · Rides · BTS Lightscape & Fireworks",
        pace: "Full Fun Day · Paced with AC Breaks",
        summary: "Em Bé's dedicated Universal Studios day! We'll take the BTS-themed Sentosa Express over to Resorts World, enjoy our favorite rides and A Universal Christmas street snowfall, catch the 7:30 PM BTS Lightscape projection show, and watch the 9:00 PM BTS fireworks together over Lake Hollywood.",
        stops: [
          {
            id: "d2-express",
            time: "8:30 AM – 9:45 AM",
            title: "Sentosa Express (BTS Edition) to Resorts World",
            placeName: "Sentosa Express · VivoCity L3",
            area: "HarbourFront MRT → VivoCity Level 3 → Resorts World",
            badge: "BTS Monorail",
            badgeType: "bts",
            description: "After breakfast near our hotel, we hop on the MRT to HarbourFront and ride the Sentosa Express monorail (wrapped in special BTS THE CITY ARIRANG decor all December!) straight to Universal Studios.",
            highlights: [
              "First photo stop together in front of the iconic rotating Universal Globe outside the gates."
            ],
            tips: [
              "Wear our comfiest sneakers today, Em Bé — and I'll pack a compact umbrella & power bank for us."
            ],
            photo: "assets/images/places/sentosa-express.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Sentosa+Express+VivoCity+Station+Singapore",
            poseKey: "express"
          },
          {
            id: "d2-uss",
            time: "10:00 AM – 7:15 PM",
            title: "Universal Studios Singapore · A Universal Christmas",
            placeName: "Universal Studios Singapore",
            area: "8 Sentosa Gateway · Resorts World Sentosa",
            badge: "Universal Day",
            badgeType: "highlight",
            description: "A full day of fun together! Hollywood Boulevard transforms into Dazzling Dessert Studios with a 10-metre Confectionery Christmas Tree, snowfall moments, Minion Land, Revenge of the Mummy, Transformers 3D, Far Far Away castle, WaterWorld, and Mel's Drive-In.",
            highlights: [
              "Morning priority rides: Transformers 3D & Revenge of the Mummy while queues are shorter.",
              "Midday AC lunch + WaterWorld live stunt show + Holiday characters (Minions, Hello Kitty & Kuromi).",
              "Golden-hour photos at Far Far Away castle, Ancient Egypt Anubis statues & Minion Land."
            ],
            tips: [
              "We'll take 30-minute cool indoor breaks every few hours so Em Bé stays comfy until the fireworks!"
            ],
            photo: "assets/images/places/uss.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Universal+Studios+Singapore",
            poseKey: "uss"
          },
          {
            id: "d2-lightscape",
            time: "7:30 PM – 9:15 PM",
            title: "BTS Lightscape & 9:00 PM Lake Hollywood Fireworks",
            placeName: "Lake Hollywood · Universal Studios",
            area: "Ancient Egypt Facade → Hollywood Lagoon",
            badge: "BTS Lightscape & Fireworks",
            badgeType: "bts",
            description: "At 7:30 PM, the Revenge of the Mummy facade comes alive with the BTS THE CITY ARIRANG Lightscape projection show — and at 9:00 PM we stand side by side at Lake Hollywood for the special Saturday fireworks set to BTS music!",
            highlights: [
              "7:30 PM: Immersive BTS projection show in Ancient Egypt.",
              "8:30–9:15 PM: Waterfront spot at Lake Hollywood for the 9:00 PM fireworks finale."
            ],
            tips: [
              "We'll wrap up rides by 7:00 PM so we never have to rush through crowds."
            ],
            photo: "assets/images/places/bts-arirang.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Lake+Hollywood+Universal+Studios+Singapore",
            poseKey: "uss"
          },
          {
            id: "d2-sentosa-extra",
            time: "Optional Sentosa BTS Stops",
            title: "BTS POP-UP, Fan Village & Palawan 10m Pixel Inflatable",
            placeName: "Sentosa · RWS & Palawan Beach",
            area: "Resorts World Convention Centre & Beach Station",
            badge: "Optional BTS Spots",
            badgeType: "optional",
            description: "If we ever feel like hopping out to explore Sentosa's extra BTS THE CITY playgrounds (11:00 AM–10:00 PM), there's the official BTS POP-UP & ARMY Fan Village at RWS Convention Centre, the 10-metre pixel-art inflatable at Palawan Beach, and Sentosa Sensoryscape's glowing Tape Hammock.",
            highlights: [
              "RWS Fan Village (Play, Taste & Beauty zones) & official BTS POP-UP.",
              "Palawan Beach 10m BTS pixel inflatable & Weverse Stamp Rally."
            ],
            tips: [
              "Only if we have extra time/energy — enjoying USS together without rushing comes first."
            ],
            photo: "assets/images/places/palawan.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Palawan+Beach+Sentosa+Singapore",
            poseKey: "sentosa-beach"
          }
        ]
      },
      {
        dayNumber: 3,
        date: "2026-12-20",
        shortLabel: "Day 3 · Dec 20",
        title: "BTS World Tour 'ARIRANG' Concert Day",
        theme: "Easy Morning · Recharge · National Stadium 7:00 PM",
        pace: "Save Energy for Tonight",
        summary: "The night Em Bé has been waiting for! We'll sleep in a bit, take an easy morning walk to the National Museum BTS Dance Mirror (or Fort Canning Tree Tunnel), rest and dress up back at our hotel, then head early to National Stadium for BTS at 7:00 PM.",
        stops: [
          {
            id: "d3-museum",
            time: "10:00 AM – 11:15 AM",
            title: "National Museum of Singapore · BTS Dance Mirror",
            placeName: "National Museum of Singapore",
            area: "93 Stamford Road · 15 min walk from hotel",
            badge: "BTS Dance Mirror",
            badgeType: "bts",
            description: "A gentle morning stroll right from our hotel to the white neoclassical facade of the National Museum, home to the outdoor BTS THE CITY ARIRANG Dance Mirror installation near Gemmill Fountain.",
            highlights: [
              "Try a fun clip at the outdoor BTS Dance Mirror & snap crisp white-arch photos.",
              "Free outdoor forecourt — no timed museum ticket needed."
            ],
            tips: [
              "If skies are sunny and Em Bé wants greenery instead, we can swap this for Fort Canning Tree Tunnel right beside us — just picking ONE so you stay rested for tonight!"
            ],
            photo: "assets/images/places/museum.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=National+Museum+of+Singapore",
            poseKey: "museum"
          },
          {
            id: "d3-fort",
            time: "Morning Swap Option",
            title: "Fort Canning Park · Tree Tunnel",
            placeName: "Fort Canning Tree Tunnel",
            area: "Fort Canning Park · Dhoby Ghaut side",
            badge: "Alternative Morning",
            badgeType: "optional",
            description: "Lush spiral staircase framed by morning sunbeams and rainforest branches — super close to our hotel if we want dramatic upward shots before lunch.",
            highlights: [
              "We'll keep the wait under 15–20 minutes — if the line is long, we'll use the shady park steps instead."
            ],
            tips: [
              "Skip if it rained or if concert gate check-in requires arriving early."
            ],
            photo: "assets/images/places/fort-canning.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Fort+Canning+Tree+Tunnel+Singapore",
            poseKey: "fort"
          },
          {
            id: "d3-lunch-rest",
            time: "11:45 AM – 2:45 PM",
            title: "Cozy Lunch & Concert Prep Back at Our Hotel",
            placeName: "Grand Park City Hall / Raffles City",
            area: "City Hall District",
            badge: "Rest & Get Ready",
            badgeType: "stay",
            description: "Grab an easy lunch nearby (or Peranakan dishes at National Kitchen by Violet Oon), then head back to our room to nap, charge every battery, put on our concert outfits, and double-check our digital tickets.",
            highlights: [
              "Pack concert essentials: clear/permitted bag, portable charger, rain poncho, water & lightstick."
            ],
            tips: [
              "Let's eat a good meal before heading to the stadium so Em Bé has plenty of energy for every encore!"
            ],
            photo: "assets/images/places/national-gallery.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Raffles+City+Singapore",
            poseKey: "violet"
          },
          {
            id: "d3-stadium",
            time: "3:30 PM – 10:30 PM",
            title: "BTS WORLD TOUR 'ARIRANG' · Singapore National Stadium",
            placeName: "Singapore National Stadium",
            area: "1 Stadium Drive · Stadium MRT (CC6)",
            badge: "Concert · 7:00 PM",
            badgeType: "bts",
            description: "Our big concert night! We'll reach The Kallang early to see the Feel Alive Zone along Stadium Riverside Walk and the OCBC Square BTS Sphere, snap skyline ARMY photos together, enter our gate smoothly, and sing our hearts out at 7:00 PM!",
            highlights: [
              "3:30–5:00 PM: Feel Alive Zone & BTS Sphere outside the stadium.",
              "5:00–6:30 PM: Security, gate entry & finding our seats.",
              "7:00 PM: BTS WORLD TOUR 'ARIRANG' LIVE IN SINGAPORE!",
              "After the encore: We'll take our time walking out calmly toward Stadium MRT."
            ],
            tips: [
              "Take Circle Line straight to Stadium MRT (CC6) — never Kallang MRT."
            ],
            photo: "assets/images/places/bts-arirang.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Singapore+National+Stadium",
            poseKey: "kallang"
          }
        ]
      },
      {
        dayNumber: 4,
        date: "2026-12-21",
        shortLabel: "Day 4 · Dec 21",
        title: "Studio Ghibli, Marina Bay & Christmas Wonderland",
        theme: "West Lawn Ghibli · Golden Hour Bay · Spectra & Supertrees",
        pace: "Scenic · Midday Rest Before Evening",
        summary: "Sleep in gently after concert night! We'll spend the morning inside The Story of Studio Ghibli at Gardens by the Bay, rest in the afternoon, then dress up for Marina Bay's golden hour, a twilight dinner high above the skyline, Spectra fountains, and Christmas Wonderland.",
        stops: [
          {
            id: "d4-ghibli",
            time: "10:30 AM – 12:30 PM",
            title: "The Story of Studio Ghibli · Gardens by the Bay",
            placeName: "Gardens by the Bay · West Lawn",
            area: "18 Marina Gardens Drive · Next to Active Garden",
            badge: "Brand New · Opens Dec 19",
            badgeType: "highlight",
            description: "The world-premiere 3,500 sqm Studio Ghibli exhibition opening right during our trip! We'll step inside 12 life-sized film sets — including an 8-metre Spirited Away bathhouse, Howl's Moving Castle, and Totoro's rainy bus stop.",
            highlights: [
              "Target the 11:00 AM timed entry slot (arriving 15 min early at West Lawn).",
              "Rainy-day/cool swap: Cloud Forest misty mountain waterfall & Flower Dome."
            ],
            tips: [
              "Wear breezy morning outfits and comfy shoes before our afternoon break."
            ],
            photo: "assets/images/places/gardens-ghibli.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Gardens+by+the+Bay+West+Lawn+Singapore",
            poseKey: "flower"
          },
          {
            id: "d4-cloud",
            time: "Optional Conservatory Swap",
            title: "Cloud Forest & Flower Dome",
            placeName: "Cloud Forest · Gardens by the Bay",
            area: "18 Marina Gardens Drive",
            badge: "Cool Indoor Swap",
            badgeType: "optional",
            description: "If Em Bé prefers stepping into a cool misty mountain waterfall and Mediterranean flower gardens instead of West Lawn, Cloud Forest & Flower Dome are open 9:00 AM–9:00 PM.",
            highlights: [
              "Bring a light cardigan — the glass domes stay wonderfully cool inside!"
            ],
            tips: [
              "Pick either Studio Ghibli OR the domes for the morning so we keep our afternoon nap."
            ],
            photo: "assets/images/places/cloud-forest.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Cloud+Forest+Gardens+by+the+Bay+Singapore",
            poseKey: "cloud"
          },
          {
            id: "d4-merlion-helix",
            time: "4:15 PM – 5:45 PM",
            title: "Merlion Park & The Helix Bridge Golden Hour",
            placeName: "Merlion Park & Helix Bridge",
            area: "1 Fullerton Road → Marina Bay Waterfront",
            badge: "Golden Hour Walk",
            badgeType: "highlight",
            description: "After resting and dressing up nicely back at Grand Park City Hall, we'll walk along the waterfront from Merlion Park toward the Helix Bridge as the sky turns gold and pink over Marina Bay.",
            highlights: [
              "Postcard skyline views of Marina Bay Sands across the water.",
              "Evening breeze along Helix Bridge's glowing viewing pods."
            ],
            tips: [
              "We can hop in a quick Grab between Merlion and Marina Bay Sands to keep Em Bé's feet happy."
            ],
            photo: "assets/images/places/merlion.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Merlion+Park+Singapore",
            poseKey: "merlion"
          },
          {
            id: "d4-mbs-dinner",
            time: "6:00 PM – 7:45 PM",
            title: "Sunset Dinner Overlooking Marina Bay (Level 57)",
            placeName: "Marina Bay Sands · Level 57",
            area: "10 Bayfront Avenue · Hotel Tower 2",
            badge: "Twilight Dinner",
            badgeType: "highlight",
            description: "Just the two of us high up on Level 57 overlooking Marina Bay and the Gardens by the Bay Supertrees, watching sunset fade into glowing city lights and the 7:00 PM ARIRANG red landmark illuminations below.",
            highlights: [
              "Smart-casual dinner attire — dress up together and savor a slow evening meal.",
              "Panoramic views over both the bay skyline and the Supertree Grove."
            ],
            tips: [
              "Arrive at Hotel Tower 2 lobby around 5:45 PM for a relaxed ride up."
            ],
            photo: "assets/images/places/mbs-skyline.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Spago+Dining+Room+Marina+Bay+Sands",
            poseKey: "helix"
          },
          {
            id: "d4-spectra",
            time: "8:00 PM – 8:20 PM",
            title: "Spectra — A Light & Water Show",
            placeName: "Marina Bay Sands Event Plaza",
            area: "Waterfront Promenade outside The Shoppes",
            badge: "Free Night Show",
            badgeType: "highlight",
            description: "Step out to the waterfront Event Plaza for the 8:00 PM Spectra show — 15 minutes of dancing fountain jets, colorful lasers, and orchestral music shimmering right over the water.",
            highlights: [
              "Monday showtimes at 8:00 PM & 9:00 PM (free waterfront seating)."
            ],
            tips: [
              "Stay right on the boardwalk afterward to see Helix Bridge and Fullerton glowing in Ari Red."
            ],
            photo: "assets/images/places/spectra.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Spectra+Light+and+Water+Show+Marina+Bay+Sands",
            poseKey: "spectra"
          },
          {
            id: "d4-supertrees",
            time: "9:00 PM – 10:15 PM",
            title: "Christmas Wonderland & 9:35 PM BTS Supertrees Show",
            placeName: "Supertree Grove · Gardens by the Bay",
            area: "18 Marina Gardens Drive",
            badge: "Christmas + BTS · 9:35 PM",
            badgeType: "bts",
            description: "End the night beneath the glowing Supertrees at Christmas Wonderland 2026 — featuring the Italian Spalliera luminarie, Blizzard Time snowfall, Flying Santa over The Meadow, and the special 9:35–9:50 PM BTS Light & Music Showcase.",
            highlights: [
              "9:35–9:50 PM: Official BTS THE CITY Light & Music Showcase at Supertree Grove.",
              "Timed entry for Christmas Wonderland (or free scenic viewing from World of Plants)."
            ],
            tips: [
              "If we're ready to rest after Spectra, we head home anytime — or swing by Orchard Road's Christmas canopy if we want one last festive stroll."
            ],
            photo: "assets/images/places/supertrees.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Supertree+Grove+Gardens+by+the+Bay+Singapore",
            poseKey: "supertree"
          },
          {
            id: "d4-orchard",
            time: "Optional Late-Night Lights",
            title: "Orchard Road · Christmas on A Great Street",
            placeName: "ION Orchard & Ngee Ann City",
            area: "Orchard MRT · 3.1 km Golden Light-Up",
            badge: "Christmas Lights",
            badgeType: "optional",
            description: "Walk under sparkling golden arches along Singapore's most iconic Christmas boulevard, with Great Christmas Villages at Ngee Ann City & Shaw House and nightly projections on Hilton Orchard.",
            highlights: [
              "Lights glow nightly from 6:30 PM until midnight (Sun–Thu)."
            ],
            tips: [
              "A lovely late-evening alternative if we skip Supertrees and want holiday dessert & street lights."
            ],
            photo: "assets/images/places/orchard.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=ION+Orchard+Singapore",
            poseKey: "orchard"
          }
        ]
      },
      {
        dayNumber: 5,
        date: "2026-12-22",
        shortLabel: "Day 5 · Dec 22",
        title: "Chinatown Morning & Flying Home Together",
        theme: "Pagoda Street · Temples · Maxwell Chicken Rice · Changi",
        pace: "Easy Morning · Smooth Airport Buffer",
        summary: "Our final morning in Singapore! We'll pack comfortably, leave our bags with the hotel, enjoy a colorful walk through Chinatown and Hainanese chicken rice at Maxwell, then head calmly to Changi Terminal 2 for SQ 186 home.",
        stops: [
          {
            id: "d5-chinatown",
            time: "9:00 AM – 10:45 AM",
            title: "Chinatown Heritage Walk · Pagoda St & Two Iconic Temples",
            placeName: "Pagoda Street · Sri Mariamman & Buddha Tooth Temple",
            area: "Chinatown MRT · South Bridge Road",
            badge: "Heritage Walk",
            badgeType: "highlight",
            description: "Just one MRT stop from our hotel: colorful shophouse shutters and red lanterns on Pagoda Street, the sculpted gopuram tower of Sri Mariamman Temple, and the dramatic crimson roofs of Buddha Tooth Relic Temple.",
            highlights: [
              "Pagoda Street shophouses + Sri Mariamman & Buddha Tooth Relic exteriors.",
              "Rainy-day swap: Old Hill Street's rainbow windows & National Gallery BTS Art Trail (plus New Bahru creative cafes if we want a coffee stop)."
            ],
            tips: [
              "Cream or pastel outfits look gorgeous against the red temple walls, Em Bé!"
            ],
            photo: "assets/images/places/chinatown.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Pagoda+Street+Chinatown+Singapore",
            poseKey: "chinatown"
          },
          {
            id: "d5-sri-buddha",
            time: "9:40 AM – 10:40 AM",
            title: "Buddha Tooth Relic & Sri Mariamman Temple Exteriors",
            placeName: "South Bridge Road Temples",
            area: "244 & 288 South Bridge Road",
            badge: "Temple Architecture",
            badgeType: "highlight",
            description: "Two stunning architectural landmarks just five minutes apart on foot — ornate Hindu carvings at Sri Mariamman and bold crimson Tang architecture at Buddha Tooth Relic Temple.",
            highlights: [
              "Open the Pose Suggestions button here to see framing ideas outside both temples."
            ],
            tips: [
              "Cover shoulders/knees and keep poses respectful outside temple entrances."
            ],
            photo: "assets/images/places/buddha-tooth.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Buddha+Tooth+Relic+Temple+Singapore",
            poseKey: "buddha"
          },
          {
            id: "d5-maxwell",
            time: "10:45 AM – 11:45 AM",
            title: "Farewell Hawker Lunch at Maxwell Food Centre",
            placeName: "Maxwell Food Centre",
            area: "1 Kadayanallur Street · Opposite Buddha Tooth Temple",
            badge: "Must-Eat Lunch",
            badgeType: "highlight",
            description: "One last classic Singaporean meal together — fragrant Hainanese chicken rice, iced sugar cane juice, and traditional kopi right across the street before heading back for our bags.",
            highlights: [
              "If a famous stall line is over 15 minutes, we'll pick a nearby open stall so we stay relaxed for the airport."
            ],
            tips: [
              "Keep a few SGD notes handy for traditional hawker stalls."
            ],
            photo: "assets/images/places/maxwell.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Maxwell+Food+Centre+Singapore",
            poseKey: "maxwell"
          },
          {
            id: "d5-gallery-alt",
            time: "Rainy Morning Swap",
            title: "Old Hill Street Windows & National Gallery Singapore",
            placeName: "Old Hill Street & National Gallery",
            area: "Civic District · 10 min walk from hotel",
            badge: "Rainy-Day Backup",
            badgeType: "optional",
            description: "If morning rain visits, we stay right beside our hotel with quick rainbow-shutter photos at Old Hill Street Police Station and sheltered art galleries & BTS Art Trail spots inside National Gallery Singapore.",
            highlights: [
              "927 rainbow shutters + sheltered neoclassical bridges just minutes from luggage pickup."
            ],
            tips: [
              "Shoot Old Hill Street safely from the opposite sidewalk."
            ],
            photo: "assets/images/places/old-hill.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Old+Hill+Street+Police+Station+Singapore",
            poseKey: "oldhill"
          },
          {
            id: "d5-return",
            time: "12:45 PM – 6:40 PM",
            title: "Grab Our Bags → Changi T2 → SQ 186 Home",
            placeName: "Changi Airport Terminal 2 (SIN)",
            area: "Depart 5:30 PM SGT → Arrive SGN T2 6:40 PM",
            badge: "Flight Home · 2h 10m",
            badgeType: "flight",
            description: "Collect our suitcases at Grand Park City Hall around 12:15 PM, leave for Changi Terminal 2 by 12:45–1:00 PM, pick up last-minute souvenirs, and fly home together on Singapore Airlines SQ 186.",
            highlights: [
              "Departs SIN Terminal 2 at 5:30 PM SGT and lands in Ho Chi Minh City Terminal 2 at 6:40 PM."
            ],
            tips: [
              "Quick final check of the hotel safe, passports, chargers, and concert merch before leaving!"
            ],
            photo: "assets/images/places/grand-park.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Changi+Airport+Terminal+2+Singapore",
            poseKey: null
          }
        ]
      }
    ]
  }
];

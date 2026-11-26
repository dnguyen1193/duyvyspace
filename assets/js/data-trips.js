window.TRIPS_DATA = [
  {
    id: "singapore-2026",
    title: "Singapore Getaway",
    subtitle: "Rain waterfalls, Universal thrills, BTS 'ARIRANG', & Marina Bay nights",
    country: "Singapore",
    startDate: "2026-12-18",
    endDate: "2026-12-22",
    dateLabel: "Dec 18 – Dec 22, 2026 · 5 Days / 4 Nights",
    coverImage: "assets/images/places/mbs-skyline.webp",
    flights: [
      {
        direction: "Outbound · Fri, Dec 18, 2026",
        airline: "Singapore Airlines · SQ 177",
        route: "SGN (Terminal 2) → SIN (Changi)",
        depart: "12:10 PM (Ho Chi Minh City)",
        arrive: "3:30 PM (Singapore · SGT)",
        duration: "2h 20m · Economy (W)",
        details: "Seats 46A & 46B · 7 kg carry-on · 30 kg checked bag per guest · Arrival terminal TBA on airline app"
      },
      {
        direction: "Return · Tue, Dec 22, 2026",
        airline: "Singapore Airlines · SQ 186",
        route: "SIN (Terminal 2) → SGN (Terminal 2)",
        depart: "5:30 PM (Singapore · SGT)",
        arrive: "6:40 PM (Ho Chi Minh City)",
        duration: "2h 10m · Economy (V)",
        details: "7 kg carry-on · 25 kg checked bag per guest · Arrive at Changi T2 around 2:30 PM"
      }
    ],
    hotel: {
      name: "Grand Park City Hall",
      address: "10 Coleman Street, Singapore 179809",
      checkIn: "Fri, Dec 18, 2026 · 3:00 PM onwards",
      checkOut: "Tue, Dec 22, 2026 · by 12:00 PM",
      room: "Premier Double or Twin Room · 2 Adults (1 King Bed requested)",
      photo: "assets/images/places/grand-park.webp",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Grand+Park+City+Hall+Singapore+10+Coleman+Street"
    },
    eventsBanner: [
      {
        title: "BTS WORLD TOUR 'ARIRANG'",
        when: "Sun, Dec 20 · 7:00 PM",
        where: "Singapore National Stadium",
        tone: "bts"
      },
      {
        title: "BTS THE CITY ARIRANG Singapore",
        when: "Dec 1 – Dec 31, 2026",
        where: "Jewel 8/9 PM · USS Lightscape & Fireworks · RWS POP-UP · Marina Bay Red Light-ups",
        tone: "bts"
      },
      {
        title: "Christmas Wonderland 2026",
        when: "Nov 27 – Jan 3 · 6:30 – 11:00 PM",
        where: "Supertree Grove & The Meadow (Timed Entry)",
        tone: "festive"
      },
      {
        title: "A Universal Christmas",
        when: "Nov 27 – Jan 3 · All Day",
        where: "Universal Studios Singapore · Dazzling Dessert Studios",
        tone: "festive"
      },
      {
        title: "The Story of Studio Ghibli",
        when: "Public Opens Dec 19, 2026",
        where: "Gardens by the Bay · West Lawn (12 Film Sets)",
        tone: "art"
      },
      {
        title: "Christmas on A Great Street",
        when: "Nov 17 – Jan 3 · 6:30 PM+",
        where: "Orchard Road 3.1 km Golden Lights & Villages",
        tone: "festive"
      }
    ],
    days: [
      {
        dayNumber: 1,
        date: "2026-12-18",
        shortLabel: "Day 1 · Dec 18",
        title: "Touchdown & Jewel Changi Magic",
        theme: "Arrival · Rain Vortex · BTS Light Showcase",
        pace: "Relaxed · 1 main hub",
        summary: "Land in Singapore mid-afternoon, explore Jewel's lush indoor waterfall and Christmas wonderland right at the airport, catch the 8:00 PM BTS Light & Music Showcase, and settle into Grand Park City Hall.",
        stops: [
          {
            id: "d1-flight",
            time: "12:10 PM – 3:30 PM",
            title: "Flight SQ 177 · Ho Chi Minh City to Singapore",
            placeName: "Changi Airport (SIN)",
            area: "Singapore Airlines · Seats 46A & 46B",
            badge: "Flight · 2h 20m",
            badgeType: "flight",
            description: "Depart SGN Terminal 2 at 12:10 PM local time and land at Singapore Changi Airport at 3:30 PM SGT (Singapore is 1 hour ahead of Vietnam). Clear immigration, collect luggage, and follow signs to public Jewel Arrival Hall.",
            highlights: [
              "Keep SG Arrival Card confirmation ready (completed online Dec 16–17).",
              "T1 connects directly to Jewel L1; T2/T3 connect via air-conditioned pedestrian link bridges on L2."
            ],
            tips: [
              "Grab an eSIM signal and keep luggage near while snapping first photos."
            ],
            photo: "assets/images/places/jewel.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Singapore+Changi+Airport",
            poseKey: null
          },
          {
            id: "d1-jewel",
            time: "4:45 PM – 8:20 PM",
            title: "Jewel Changi · Rain Vortex, 16m Tree & BTS Showcase",
            placeName: "Jewel Changi Airport",
            area: "78 Airport Boulevard · Forest Valley L1–L4",
            badge: "BTS Showcase · 8:00 PM",
            badgeType: "bts",
            description: "Step into the Shiseido Forest Valley to admire the 40-metre indoor HSBC Rain Vortex, the towering 16-metre Christmas tree, PokéXciting 30th Anniversary displays, and the Level 4 BTS Welcome spot before the 8:00 PM BTS Light & Music Showcase and 8:05 PM 'Let It Snow!' artificial snowfall.",
            highlights: [
              "4:45–6:15 PM: Daytime waterfall & Forest Valley portraits across Levels 1–3.",
              "6:15–7:25 PM: Relaxed early dinner inside Jewel before finding a viewing rail.",
              "8:00 PM: Official BTS THE CITY ARIRANG Light & Music Showcase at Rain Vortex.",
              "8:05 PM: 'Let It Snow!' festive snowfall right after the showcase."
            ],
            tips: [
              "Rain Vortex runs 10:00 AM–10:00 PM; reach your L2/L3 rail around 7:35 PM for a clear view.",
              "If tired after landing, skip the 8:00 PM wait and head straight to the hotel."
            ],
            photo: "assets/images/places/jewel.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Jewel+Changi+Airport+HSBC+Rain+Vortex",
            poseKey: "jewel"
          },
          {
            id: "d1-hotel",
            time: "8:30 PM – 9:30 PM",
            title: "Check-in & Unwind at Grand Park City Hall",
            placeName: "Grand Park City Hall",
            area: "10 Coleman Street · Civic District",
            badge: "Hotel Check-In",
            badgeType: "stay",
            description: "Take a 30-minute Grab/taxi ride from Changi to Grand Park City Hall right in the heart of Singapore's Civic District, minutes from City Hall MRT, Fort Canning, and the river.",
            highlights: [
              "Drop bags, unpack outfits for Universal Day tomorrow, and recharge power banks.",
              "Request a quiet King Bed room upon check-in."
            ],
            tips: [
              "City Hall MRT & Clarke Quay MRT are both an easy 6–10 minute walk away."
            ],
            photo: "assets/images/places/grand-park.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Grand+Park+City+Hall+Singapore",
            poseKey: null
          },
          {
            id: "d1-clarke",
            time: "Optional Late Walk",
            title: "Clarke Quay & Read Bridge Riverside Stroll",
            placeName: "Clarke Quay · Read Bridge",
            area: "Singapore River · 12 min walk from hotel",
            badge: "Optional Evening",
            badgeType: "optional",
            description: "If we still have energy after check-in, take a gentle evening walk along the Singapore River past colorful shophouses and glowing bridges before turning in early.",
            highlights: [
              "Soft blue-hour/night reflections over Read Bridge and Clarke Quay promenade."
            ],
            tips: [
              "Keep the night light so both of us are fresh for a full Universal Studios Saturday."
            ],
            photo: "assets/images/places/clarke-quay.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Read+Bridge+Clarke+Quay+Singapore",
            poseKey: "clarke"
          }
        ]
      },
      {
        dayNumber: 2,
        date: "2026-12-19",
        shortLabel: "Day 2 · Dec 19",
        title: "Universal Studios Singapore Day",
        theme: "Universal Christmas · Rides · BTS Lightscape & Fireworks",
        pace: "Full Park Day · Paced with indoor breaks",
        summary: "Our dedicated Universal Studios Singapore day! Enjoy thrilling rides, A Universal Christmas festivities at Dazzling Dessert Studios, the 7:30 PM BTS Lightscape projection show, and 9:00 PM fireworks over Lake Hollywood.",
        stops: [
          {
            id: "d2-express",
            time: "8:30 AM – 9:45 AM",
            title: "Sentosa Express (BTS Edition) to Resorts World",
            placeName: "Sentosa Express · VivoCity L3",
            area: "City Hall MRT → HarbourFront → Resorts World Station",
            badge: "Transit · BTS Theme",
            badgeType: "bts",
            description: "Head out after breakfast via MRT to HarbourFront, walk up to VivoCity Level 3, and ride the Sentosa Express monorail (featuring special BTS THE CITY train wraps all December) straight into Resorts World Sentosa.",
            highlights: [
              "Snap quick photos at the iconic Universal Studios rotating Globe outside the gates before entering."
            ],
            tips: [
              "Wear comfortable broken-in sneakers, bring a compact umbrella/poncho and a full power bank."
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
            badge: "Main Day · Fixed",
            badgeType: "highlight",
            description: "Spend the day exploring all themed zones decorated for A Universal Christmas — Hollywood's Dazzling Dessert Studios and 10m Confectionery Christmas Tree, Minion Land, Revenge of the Mummy, Transformers 3D, Far Far Away castle, WaterWorld stunt show, and Mel's Drive-In.",
            highlights: [
              "Morning priority rides: Revenge of the Mummy & Transformers: The Ride 3D while lines are shorter.",
              "Midday AC lunch + WaterWorld stunt show (check showtimes on the USS app).",
              "Afternoon golden-hour photos at Far Far Away castle, Ancient Egypt Anubis statues, and Minion Land.",
              "Holiday treats, character greetings (Minions, Hello Kitty & Kuromi), and street snowfall moments."
            ],
            tips: [
              "Take 30-minute AC rest breaks every 2–3 hours so we still have energy for evening fireworks.",
              "Confirm re-entry policy before ever stepping outside the park gates."
            ],
            photo: "assets/images/places/uss.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Universal+Studios+Singapore",
            poseKey: "uss"
          },
          {
            id: "d2-lightscape",
            time: "7:30 PM – 9:15 PM",
            title: "BTS Lightscape & 9:00 PM Lake Hollywood Fireworks",
            placeName: "Lake Hollywood · Universal Studios Singapore",
            area: "Ancient Egypt Facade → Hollywood Lagoon",
            badge: "BTS Lightscape & Fireworks",
            badgeType: "bts",
            description: "Watch the BTS Lightscape projection show on the Revenge of the Mummy facade starting at 7:30 PM, then stroll over to Lake Hollywood by 8:30 PM for the 9:00 PM fireworks spectacular set to BTS music.",
            highlights: [
              "7:30 PM: Immersive BTS projection mapping at Revenge of the Mummy.",
              "8:30–9:15 PM: Waterfront spot at Lake Hollywood for the 9:00 PM fireworks."
            ],
            tips: [
              "Stop queuing for long rides by 7:00 PM so you never rush before the shows."
            ],
            photo: "assets/images/places/uss.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Lake+Hollywood+Universal+Studios+Singapore",
            poseKey: "uss"
          },
          {
            id: "d2-sentosa-extra",
            time: "Optional Sentosa Add-Ons",
            title: "BTS Fan Village, Palawan 10m Pixel Inflatable & Sensoryscape",
            placeName: "Sentosa Island · RWS & Palawan Beach",
            area: "Resorts World Convention Centre & Beach Station",
            badge: "Optional BTS Spots",
            badgeType: "optional",
            description: "If you want extra Sentosa BTS photo stops (on a relaxed detour or swap), check out the RWS BTS POP-UP & Fan Village (11:00 AM–10:00 PM), the 10-metre pixel-art inflatable at Palawan Beach, or the lush Sensoryscape Tape Hammock.",
            highlights: [
              "RWS Fan Village & POP-UP: Play, Beauty & Merch zones (POP-UP requires Weverse slot).",
              "Palawan Beach: ~10m BTS pixel inflatable along the shoreline.",
              "Sentosa Sensoryscape: Woven garden pavilions & Tape Hammock trail."
            ],
            tips: [
              "Only add these if you skip part of USS or want extra Sentosa scenery — never overpack!"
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
        pace: "Paced for Concert Night",
        summary: "Sleep in slightly, pick one easy morning photo spot near our hotel, take a full afternoon rest to charge everything and dress up, then head early to Singapore National Stadium for BTS at 7:00 PM!",
        stops: [
          {
            id: "d3-museum",
            time: "10:00 AM – 11:15 AM",
            title: "National Museum of Singapore · BTS Dance Mirror",
            placeName: "National Museum of Singapore",
            area: "93 Stamford Road · 15 min walk from hotel",
            badge: "BTS Dance Mirror",
            badgeType: "bts",
            description: "An easy morning stroll from Grand Park City Hall to the crisp white neoclassical forecourt of the National Museum, featuring the outdoor BTS Dance Mirror installation near Gemmill Fountain.",
            highlights: [
              "Outdoor BTS Dance Mirror (10:00 AM–7:00 PM) + white colonial arches for effortless morning photos.",
              "No museum ticket needed for outdoor forecourt & Dance Mirror."
            ],
            tips: [
              "Alternative swap: Fort Canning Tree Tunnel if skies are clear and queues are short — pick only ONE so you stay rested for the concert."
            ],
            photo: "assets/images/places/museum.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=National+Museum+of+Singapore",
            poseKey: "museum"
          },
          {
            id: "d3-fort",
            time: "Morning Swap Option",
            title: "Fort Canning Park · Iconic Tree Tunnel",
            placeName: "Fort Canning Tree Tunnel",
            area: "Fort Canning Park · Dhoby Ghaut side",
            badge: "Alternative Morning",
            badgeType: "optional",
            description: "Lush spiral staircase looking up into a circular canopy of greenery. Gorgeous for dramatic low-angle couple shots if you arrive before lines build.",
            highlights: [
              "Cap waiting time at 15–20 minutes — if the queue is long, use the shaded park paths instead."
            ],
            tips: [
              "Skip this if it rained recently (stairs get slick) or if VIP concert check-in is early."
            ],
            photo: "assets/images/places/fort-canning.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Fort+Canning+Tree+Tunnel+Singapore",
            poseKey: "fort"
          },
          {
            id: "d3-lunch-rest",
            time: "11:45 AM – 2:45 PM",
            title: "Lunch Nearby & Concert Recharge at Hotel",
            placeName: "Grand Park City Hall / Raffles City",
            area: "City Hall District",
            badge: "Rest & Dress Up",
            badgeType: "stay",
            description: "Enjoy a relaxed lunch near Funan, Raffles City, or National Kitchen by Violet Oon, then return to Grand Park City Hall for a real afternoon rest, outfit change, and full battery checks.",
            highlights: [
              "Check concert bag size rules, portable charger, poncho, ID, and digital ticket app (keep QR private!).",
              "Leave bulky cameras at the hotel unless permitted by event policy."
            ],
            tips: [
              "Eat a solid early meal so you aren't hungry inside the stadium."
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
            description: "Arrive at The Kallang precinct early to explore the Feel Alive Zone along Stadium Riverside Walk and the OCBC Square Sphere installation, grab snacks, pass security smoothly, and sing our hearts out at 7:00 PM!",
            highlights: [
              "3:30–5:00 PM: Feel Alive Zone & Sphere outside the stadium + skyline couple portraits.",
              "5:00–6:30 PM: Security, gate entry & finding seats.",
              "7:00 PM: BTS WORLD TOUR 'ARIRANG' IN SINGAPORE!",
              "After show: Allow 60–90 minutes to exit calmly via Stadium MRT."
            ],
            tips: [
              "Take Circle Line to Stadium MRT (CC6) — do NOT get off at Kallang MRT on the green line.",
              "Set a clear meetup landmark outside your gate in case cell signal gets crowded."
            ],
            photo: "assets/images/places/national-stadium.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Singapore+National+Stadium",
            poseKey: "kallang"
          }
        ]
      },
      {
        dayNumber: 4,
        date: "2026-12-21",
        shortLabel: "Day 4 · Dec 21",
        title: "Marina Bay & Gardens by the Bay",
        theme: "Studio Ghibli · Skyline Sunset · Spectra & Supertrees",
        pace: "Scenic · Midday rest before twilight",
        summary: "Recover gently after concert night, step into the whimsical worlds of Studio Ghibli at Gardens by the Bay, rest in the afternoon, then spend golden hour and night soaking in Marina Bay's skyline, fine dining, Spectra fountains, and Christmas Wonderland.",
        stops: [
          {
            id: "d4-ghibli",
            time: "10:30 AM – 12:30 PM",
            title: "The Story of Studio Ghibli · Gardens by the Bay",
            placeName: "Gardens by the Bay · West Lawn",
            area: "18 Marina Gardens Drive · Next to Active Garden",
            badge: "New Exhibition",
            badgeType: "highlight",
            description: "Just opened to the public on Dec 19! Wander through 12 larger-than-life interactive Studio Ghibli film scenes — from My Neighbor Totoro's rainy bus stop to Spirited Away's bathhouse — set outdoors by the lush Gardens lawn.",
            highlights: [
              "Aim for the 11:00 AM timed entry slot (arrive 15 min early at West Lawn).",
              "Alternative indoor swap if raining or sold out: Cloud Forest & Flower Dome conservatories."
            ],
            tips: [
              "Pre-book timed Ghibli tickets online and wear light breathable outfits with comfortable shoes."
            ],
            photo: "assets/images/places/gardens-ghibli.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Gardens+by+the+Bay+West+Lawn+Singapore",
            poseKey: "flower"
          },
          {
            id: "d4-cloud",
            time: "Optional Gardens Swap",
            title: "Cloud Forest & Flower Dome Conservatories",
            placeName: "Cloud Forest · Gardens by the Bay",
            area: "18 Marina Gardens Drive",
            badge: "Cool Indoor Swap",
            badgeType: "optional",
            description: "If you prefer cool air-conditioned domes over West Lawn (or want a rainy-day backup), Cloud Forest's misty indoor mountain waterfall and elevated walkways are unforgettable.",
            highlights: [
              "Open 9:00 AM–9:00 PM (last entry 8:00 PM). Bring a light cardigan for the cool mist!"
            ],
            tips: [
              "Choose either Ghibli OR the conservatories for the morning so you keep a true afternoon rest."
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
            area: "1 Fullerton Road → Marina Bay Promenade",
            badge: "Golden Hour Walk",
            badgeType: "highlight",
            description: "After an unhurried afternoon break and dressing up at Grand Park City Hall, stroll along the Marina Bay waterfront from Merlion Park toward the DNA-inspired Helix Bridge as the sky turns amber and pink.",
            highlights: [
              "Classic postcard framing with Merlion and the Marina Bay Sands towers across the water.",
              "Viewing pods along Helix Bridge catch gorgeous late-afternoon bay breezes."
            ],
            tips: [
              "Take a quick Grab between Merlion and MBS if you want to save steps in dress shoes."
            ],
            photo: "assets/images/places/merlion.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Merlion+Park+Singapore",
            poseKey: "merlion"
          },
          {
            id: "d4-mbs-dinner",
            time: "6:00 PM – 7:45 PM",
            title: "Sunset Dinner Overlooking Marina Bay (Level 57)",
            placeName: "Marina Bay Sands SkyPark · Level 57",
            area: "10 Bayfront Avenue · Hotel Tower 2",
            badge: "Twilight Dinner",
            badgeType: "highlight",
            description: "Head up to Level 57 at Marina Bay Sands (Spago Dining Room / SkyPark dining) for a celebratory twilight dinner high above the city lights, overlooking both Marina Bay and the Gardens by the Bay Supertrees.",
            highlights: [
              "Smart-casual evening attire — closed shoes, collared shirt/dress.",
              "Watch the Marina Bay skyline and ARIRANG red landmark illuminations light up below at 7:00 PM."
            ],
            tips: [
              "Reserve a window or terrace table well ahead and arrive at Hotel Tower 2 lobby 15 minutes early."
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
            area: "Waterfront Promenade in front of The Shoppes",
            badge: "Free Night Show",
            badgeType: "highlight",
            description: "Step downstairs to the waterfront Event Plaza for the 8:00 PM Spectra show — a 15-minute symphony of dancing fountain jets, colorful lasers, lava mist effects, and orchestral music.",
            highlights: [
              "Monday showtimes: 8:00 PM & 9:00 PM (free admission).",
              "Stay around the boardwalk afterward for reflections of the ARIRANG red-lit Helix Bridge and Fullerton."
            ],
            tips: [
              "Avoid flash photography during the projection sequences so the water mist glows cleanly."
            ],
            photo: "assets/images/places/spectra.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Spectra+Light+and+Water+Show+Marina+Bay+Sands",
            poseKey: "spectra"
          },
          {
            id: "d4-supertrees",
            time: "9:00 PM – 10:15 PM",
            title: "Christmas Wonderland & BTS Supertrees Showcase",
            placeName: "Supertree Grove · Gardens by the Bay",
            area: "18 Marina Gardens Drive",
            badge: "Christmas + BTS · 9:35 PM",
            badgeType: "bts",
            description: "End the night beneath the glowing Supertrees amidst Singapore's 13th annual Christmas Wonderland — Italian Spalliera luminarie towers, Blizzard Time snowfall, and the special 9:35 PM–9:50 PM BTS Light & Music Showcase.",
            highlights: [
              "9:35–9:50 PM: Official BTS THE CITY Light & Music Showcase at Supertree Grove.",
              "Timed entry tickets for Christmas Wonderland (6:30 / 7:30 / 8:30 / 9:30 PM sessions); or admire from the free World of Plants lookout if preferred."
            ],
            tips: [
              "If already tired after dinner & Spectra, head back to the hotel anytime — or swap for a quick stroll under Orchard Road's Christmas lights."
            ],
            photo: "assets/images/places/supertrees.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Supertree+Grove+Gardens+by+the+Bay+Singapore",
            poseKey: "supertree"
          },
          {
            id: "d4-orchard",
            time: "Alternative Night Walk",
            title: "Orchard Road · Christmas on A Great Street",
            placeName: "ION Orchard & Ngee Ann City",
            area: "Orchard MRT · 3.1 km Golden Light-Up",
            badge: "Christmas Lights",
            badgeType: "optional",
            description: "Singapore's famous festive boulevard stretches from Tanglin to Dhoby Ghaut with golden canopies, Great Christmas Villages at Ngee Ann City & Shaw House, and facade projections at Hilton Orchard.",
            highlights: [
              "Lights shine nightly from 6:30 PM until midnight (Sun–Thu)."
            ],
            tips: [
              "Great swap if you skip Supertrees or want late-night dessert & holiday photos."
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
        title: "Chinatown Heritage & Farewell Flight",
        theme: "Pagoda Street · Temples · Maxwell Chicken Rice · Changi",
        pace: "Easy Morning · Buffer for Airport",
        summary: "Pack comfortably, store bags at the hotel, enjoy a colorful morning walk through Chinatown and Maxwell Food Centre, then head to Changi Terminal 2 with plenty of breathing room for SQ 186 home.",
        stops: [
          {
            id: "d5-chinatown",
            time: "9:00 AM – 10:45 AM",
            title: "Chinatown Heritage Trail · Pagoda St & Two Iconic Temples",
            placeName: "Pagoda Street · Sri Mariamman & Buddha Tooth Temple",
            area: "Chinatown MRT · South Bridge Road",
            badge: "Heritage Walk",
            badgeType: "highlight",
            description: "One compact morning loop one MRT stop from Clarke Quay: colorful shophouse shutters on Pagoda Street, the ornate gopuram tower of Sri Mariamman Temple, and the dramatic red Tang-style architecture of Buddha Tooth Relic Temple.",
            highlights: [
              "Pagoda Street: Pastel shophouses, souvenirs & lively morning atmosphere.",
              "Sri Mariamman Temple (exterior): Singapore's oldest Hindu temple (6:00 AM–12:00 PM).",
              "Buddha Tooth Relic Temple (exterior): Symmetrical red facade & prayer courtyard."
            ],
            tips: [
              "Cover shoulders/knees and keep poses respectful outside temple grounds.",
              "Rainy-day swap: National Gallery Singapore + Old Hill Street rainbow windows (just 10 min from hotel)."
            ],
            photo: "assets/images/places/chinatown.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Pagoda+Street+Chinatown+Singapore",
            poseKey: "chinatown"
          },
          {
            id: "d5-sri-buddha",
            time: "9:40 AM – 10:40 AM",
            title: "Sri Mariamman & Buddha Tooth Relic Temple Exteriors",
            placeName: "South Bridge Road Temples",
            area: "244 & 288 South Bridge Road",
            badge: "Architecture Spots",
            badgeType: "highlight",
            description: "Two architectural landmarks just a 5-minute walk apart — intricate sculpted tiers at Sri Mariamman and bold crimson roofs at Buddha Tooth Relic Temple.",
            highlights: [
              "Use the pose tabs for both Sri Mariamman ('sri') and Buddha Tooth Relic Temple ('buddha') or Old Hill Street!"
            ],
            tips: [
              "Light pastel or cream outfits pop vividly against the deep red temple walls."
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
            badge: "Local Food",
            badgeType: "highlight",
            description: "Enjoy a classic Singaporean hawker lunch before flying home — Hainanese chicken rice, char kway teow, fresh sugar cane juice, and traditional kopi.",
            highlights: [
              "Cap any single stall line at 15 minutes so we stay comfortably ahead of luggage pickup."
            ],
            tips: [
              "Keep a few SGD notes/coins handy since some traditional hawker stalls prefer cash or PayNow."
            ],
            photo: "assets/images/places/maxwell.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Maxwell+Food+Centre+Singapore",
            poseKey: "maxwell"
          },
          {
            id: "d5-gallery-alt",
            time: "Rainy Morning Swap",
            title: "National Gallery Singapore & Old Hill Street Windows",
            placeName: "National Gallery & Old Hill Street",
            area: "Civic District · 10 min walk from Grand Park",
            badge: "Rainy-Day Backup",
            badgeType: "optional",
            description: "If morning rain hits, stay right near Grand Park City Hall with a slow stroll past Old Hill Street Police Station's 927 rainbow shutters and inside the cool neoclassical halls of National Gallery Singapore (BTS Art Trail).",
            highlights: [
              "Grand City Hall columns, skylit bridges, and quick return to pick up bags."
            ],
            tips: [
              "Stand on the opposite sidewalk for Old Hill Street wide shots — never step into traffic."
            ],
            photo: "assets/images/places/old-hill.webp",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Old+Hill+Street+Police+Station+Singapore",
            poseKey: "oldhill"
          },
          {
            id: "d5-return",
            time: "12:45 PM – 6:40 PM",
            title: "Collect Luggage → Changi T2 → Flight SQ 186 Home",
            placeName: "Changi Airport Terminal 2 (SIN)",
            area: "Depart 5:30 PM SGT → Arrive SGN T2 6:40 PM",
            badge: "Flight Home · 2h 10m",
            badgeType: "flight",
            description: "Pick up suitcases at Grand Park City Hall around 12:15 PM, leave by 12:45–1:00 PM for Changi Terminal 2, check bags, browse any last duty-free treats, and board Singapore Airlines SQ 186 back to Ho Chi Minh City.",
            highlights: [
              "SQ 186 departs SIN Terminal 2 at 5:30 PM SGT and arrives SGN Terminal 2 at 6:40 PM Vietnam time."
            ],
            tips: [
              "Double-check hotel safe, passports, chargers, and concert souvenirs before leaving the lobby."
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

/**
 * Student flight guides
 * Target: students flying from USA to study abroad or visit home
 * No fare data (API not connected) - focuses on timing, tips, visa, luggage
 */
import type { Guide } from "@/lib/guides";

export const studentIndiaGuide: Guide = {
  slug: "student-flights-to-india-from-usa",
  searchTo: "DEL",
  region: "International",
  photo: "https://images.pexels.com/photos/2526105/pexels-photo-2526105.jpeg?auto=compress&cs=tinysrgb&w=1600&h=640&fit=crop",
  photoAlt: "Students walking on a university campus",
  title: "Student Flights to India from the USA: Booking Guide for 2027",
  metaTitle: "Student Flights to India from USA (2027 Guide) | FaresDream",
  description: "Complete guide to booking affordable flights to India as a student: best timing, baggage tips, student discounts, and visa requirements.",
  published: "2026-12-24",
  updated: "2026-12-24",
  author: "FaresDream Travel Team",
  answer: "The cheapest months for student flights to India are January and September. Book 2-3 months ahead for December/May breaks. Air India offers the best baggage allowance (2×23 kg). Student discount sites exist but consolidator fares by phone often beat them.",
  keyFacts: [
    "January and September have the lowest fares",
    "Book 2-3 months early for December and May travel",
    "Air India allows 2 bags of 23 kg each",
    "Gulf carriers (Emirates, Qatar) also have good baggage",
    "e-Tourist visa for visits; Student visa for enrollment",
    "Phone booking can find unpublished consolidator fares"
  ],
  sources: [
    { label: "Air India baggage policy", url: "https://www.airindia.com/in/en/manage/baggage.html", checked: "2026-12-24" },
    { label: "US State Department - India travel", url: "https://travel.state.gov/content/travel/en/international-travel/International-Travel-Country-Information-Pages/India.html", checked: "2026-12-24" },
    { label: "Indian e-Visa portal", url: "https://indianvisaonline.gov.in/", checked: "2026-12-24" },
  ],
  sections: [
    {
      id: "intro",
      heading: "Flying to India as a student",
      paragraphs: [
        "Whether you are an Indian student returning home for semester breaks or an American student heading to India for study abroad, booking flights on a student budget requires planning. The good news: you can find reasonable fares if you know when to book and which airlines offer the best baggage allowances for students carrying heavy luggage.",
        "This guide covers everything students need to know about flying between the USA and India: the best times to book, airlines with generous baggage policies, student visa requirements, and how to get help booking complex itineraries."
      ]
    },
    {
      id: "best-time",
      heading: "When to book student flights to India",
      paragraphs: [
        "Timing matters more than anything else for student budgets. The academic calendar creates predictable peaks and valleys in airfare.",
        "Book early for December and May travel. These are the busiest months for student travel to India — winter break in December and summer break starting in May. Fares spike 4-6 weeks before these dates. If you know your exam schedule, book 2-3 months ahead.",
        "January and September offer the best fares. After the December rush and before summer, January fares drop significantly. Similarly, September after the fall semester starts sees lower demand. If your schedule is flexible, these months save money.",
        "Avoid booking during Diwali. The festival typically falls in October or November, and fares to India surge as families travel home. Check the exact dates each year and book around them if possible.",
        "Tuesday and Wednesday departures tend to be cheaper than weekend flights. If you can leave mid-week after your last exam, you will often find better prices."
      ]
    },
    {
      id: "baggage",
      heading: "Student baggage: which airlines are best",
      paragraphs: [
        "Students typically travel with more luggage than vacation travelers — textbooks, clothes for months away, gifts for family. Baggage allowance matters.",
        "Air India offers the most generous policy for USA-India routes: two checked bags of 23 kg each in economy. This is standard on their nonstop flights from New York (JFK), Newark (EWR), Chicago (ORD), San Francisco (SFO), and Washington (IAD).",
        "Emirates, Qatar Airways, and Etihad (via Gulf hubs) also allow two checked bags on most economy tickets. The connection adds travel time but these airlines are known for reliability and service.",
        "United and American allow baggage but check the specific fare class. Basic economy fares may only include one bag or charge for the second. If you are booking through a travel agent, ask them to confirm baggage allowance before you pay.",
        "Tip: weigh your bags before leaving. Overweight fees at the airport are expensive — often $100-200 per bag. It is cheaper to ship extra items separately if you are over the limit."
      ]
    },
    {
      id: "student-discounts",
      heading: "Do airlines offer student discounts?",
      paragraphs: [
        "Some airlines and booking platforms offer student fares, but availability varies.",
        "StudentUniverse and STA Travel partner with airlines to offer discounted fares for verified students. You will need to prove enrollment with a .edu email or student ID. The discounts are real but not always the cheapest option — compare with regular fares before booking.",
        "Air India occasionally runs student promotions, especially before the fall and spring semesters. Check their website or sign up for email alerts.",
        "Phone booking can help. Travel agents who specialize in India routes sometimes have access to consolidator fares that are not available online. These unpublished fares can beat student discount sites. Call and ask what is available for your dates — it takes 10 minutes and might save you hundreds."
      ]
    },
    {
      id: "visa",
      heading: "Visa requirements for students",
      paragraphs: [
        "Your visa type depends on why you are traveling to India.",
        "US citizens visiting family or traveling during breaks need a tourist visa. The e-Tourist visa is the fastest option — apply online at indianvisaonline.gov.in at least 4 days before travel. It costs about $25 and is valid for tourism, visiting family, or short courses.",
        "Students enrolling in Indian universities need a Student Visa (S visa). This requires an acceptance letter from your institution and must be obtained at an Indian embassy or consulate before travel. Processing takes 1-2 weeks, so apply early.",
        "Indian citizens studying in the USA traveling home do not need a visa for India, but check your passport expiration. You need at least 6 months validity and two blank pages.",
        "OCI cardholders (Overseas Citizen of India) can enter India without a visa. If you have OCI status, carry both your US passport and OCI card."
      ]
    },
    {
      id: "routes",
      heading: "Best routes for students",
      paragraphs: [
        "Direct flights save time but are not always cheapest. Here are the main options:",
        "Nonstop from major hubs: Air India and United fly nonstop from JFK, Newark, Chicago, and San Francisco to Delhi and Mumbai. Flight time is 14-17 hours. These are the fastest but often pricier.",
        "One-stop via Gulf: Emirates (Dubai), Qatar (Doha), and Etihad (Abu Dhabi) connect through their hubs. Total travel time is 18-24 hours depending on the layover. Often cheaper than nonstop, and the layover breaks up a long journey.",
        "One-stop via Europe: Lufthansa (Frankfurt), British Airways (London), and Air France (Paris) offer connections. Similar total time to Gulf routes. Can be competitive on price, especially with student fares.",
        "If you are going to a city other than Delhi or Mumbai — like Hyderabad, Bangalore, Chennai, or Kolkata — a connection is usually required anyway. Compare the total fare including the domestic leg."
      ]
    },
    {
      id: "booking-tips",
      heading: "Booking tips for students",
      paragraphs: [
        "Set fare alerts. Use Google Flights or a similar tool to track prices for your dates. Fares fluctuate daily, and an alert tells you when prices drop.",
        "Be flexible on dates if possible. Even shifting by one or two days can change the fare significantly. Use the flexible dates search to see the cheapest days to fly.",
        "Book one-way if your return date is uncertain. If you do not know when your semester ends or when you will return, booking two one-way tickets may be cheaper than changing a round-trip later. Change fees can be $200-400.",
        "Consider booking by phone. Complex itineraries — multi-city trips, adding a domestic connection, or booking for a group — are easier to arrange with an agent. They can also hold fares while you check with family. FaresDream agents are available 24/7 and specialize in USA-India routes."
      ]
    },
    {
      id: "faq",
      heading: "Frequently asked questions",
      paragraphs: [
        "Can I bring my laptop and books as carry-on? Yes. Most airlines allow one carry-on bag plus a personal item. Keep your laptop and valuables in your personal item so they stay with you.",
        "What if I need to change my flight? Change policies vary by airline and fare type. Flexible fares allow free changes; basic economy charges fees. Ask before booking, especially if your exam schedule might shift.",
        "Is travel insurance worth it for students? Yes, especially for long trips. University health insurance often does not cover you abroad. Travel insurance covers medical emergencies, trip cancellation, and lost luggage. Many policies cost under $50 for a round trip.",
        "Can my parents book the ticket for me? Yes. The ticket just needs your legal name as it appears on your passport. Payment can come from anyone. If booking by phone, your parent can call and book on your behalf."
      ]
    }
  ],
  faqs: [
    { q: "What is the cheapest month to fly to India as a student?", a: "January and September typically have the lowest fares. December and May are the most expensive due to academic breaks." },
    { q: "How much baggage can I take to India?", a: "Most airlines on USA-India routes allow two checked bags of 23 kg each in economy. Air India and Gulf carriers are the most generous." },
    { q: "Do I need a visa to visit India as a US student?", a: "Yes. US citizens need either an e-Tourist visa (apply online, 4+ days ahead) for visits or a Student visa for enrollment in Indian institutions." },
    { q: "Can I get a student discount on flights to India?", a: "Some platforms like StudentUniverse offer student fares. Phone booking through consolidators may also find unpublished lower fares." }
  ],
  related: [
    { label: "Cheap flights to Delhi", href: "/destinations/delhi" },
    { label: "Cheap flights to Mumbai", href: "/destinations/mumbai" },
    { label: "Air India", href: "/airlines/air-india" },
    { label: "Emergency flights to India", href: "/guides/last-minute-emergency-flights-to-india-from-usa" },
  ],
};

export const studentNigeriaGuide: Guide = {
  slug: "student-flights-to-nigeria-from-usa",
  searchTo: "LOS",
  region: "International",
  photo: "https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg?auto=compress&cs=tinysrgb&w=1600&h=640&fit=crop",
  photoAlt: "University students studying together",
  title: "Student Flights to Nigeria from the USA: Booking Guide for 2027",
  metaTitle: "Student Flights to Nigeria from USA (2027 Guide) | FaresDream",
  description: "Complete guide to booking affordable flights to Nigeria as a student: best timing, baggage tips, and what you need to know before traveling.",
  published: "2026-12-24",
  updated: "2026-12-24",
  author: "FaresDream Travel Team",
  answer: "September through November offers the lowest fares to Nigeria. December is by far the most expensive — book by September for December travel. Ethiopian Airlines via Addis Ababa typically has the best fares and baggage allowance (2×23 kg). Yellow fever vaccination is required.",
  keyFacts: [
    "September-November has the lowest fares",
    "December fares can be 2-3x higher — book early",
    "Ethiopian Airlines often has the best prices",
    "Two bags (23 kg each) on most Africa routes",
    "Yellow fever vaccination required for entry",
    "No nonstop USA-Nigeria flights currently"
  ],
  sources: [
    { label: "Ethiopian Airlines baggage", url: "https://www.ethiopianairlines.com/baggage", checked: "2026-12-24" },
    { label: "US State Department - Nigeria travel", url: "https://travel.state.gov/content/travel/en/international-travel/International-Travel-Country-Information-Pages/Nigeria.html", checked: "2026-12-24" },
  ],
  sections: [
    {
      id: "intro",
      heading: "Flying to Nigeria as a student",
      paragraphs: [
        "Nigerian students in American universities make up one of the largest African student populations in the USA. Whether you are heading home for the holidays, returning after summer, or an American student traveling to Nigeria for study or research, this guide helps you find affordable flights and navigate the booking process.",
        "Lagos (LOS) is the main gateway, with Abuja (ABV) as the secondary hub. No airline currently flies nonstop from the USA to Nigeria, so all routes involve at least one connection. The key is choosing the right connecting hub and airline."
      ]
    },
    {
      id: "best-time",
      heading: "When to book student flights to Nigeria",
      paragraphs: [
        "December is the most expensive month. Christmas travel to Nigeria is extremely popular — fares can double or triple compared to other months. If you must travel in December, book by September at the latest.",
        "January and February offer relief. After the holiday rush, fares drop significantly. If your break extends into January, consider flying back early January rather than late December.",
        "Summer travel (May-August) is moderately priced. Demand is steady but not as intense as December. Book 6-8 weeks ahead for the best prices.",
        "September through November is the sweet spot. After summer and before the December rush, these months often have the lowest fares to Lagos and Abuja."
      ]
    },
    {
      id: "routes",
      heading: "Best routes from the USA to Nigeria",
      paragraphs: [
        "No nonstop flights currently operate between the USA and Nigeria. Here are your connection options:",
        "Ethiopian Airlines via Addis Ababa (ADD): Often the most affordable option. Ethiopian flies from Washington (IAD), Newark (EWR), Chicago (ORD), and Los Angeles (LAX) to Addis Ababa, then onward to Lagos and Abuja. Baggage allowance is generous — two bags of 23 kg each.",
        "Delta/Air France via Paris (CDG): Delta's partnership with Air France offers connections through Paris. Convenient from East Coast cities. Total travel time around 15-18 hours.",
        "British Airways via London (LHR): Good option from multiple US cities. BA has frequent Lagos service from Heathrow.",
        "Emirates via Dubai (DXB): Longer routing but competitive fares. Dubai connection adds time but Emirates' service and baggage allowance are excellent.",
        "Royal Air Maroc via Casablanca (CMN): Sometimes has very competitive fares. Worth checking, especially from New York or Washington."
      ]
    },
    {
      id: "baggage",
      heading: "Baggage for student travel",
      paragraphs: [
        "Students traveling to Nigeria often carry extra luggage — gifts for family, supplies, electronics. Baggage allowance matters.",
        "Ethiopian Airlines is the most generous: two checked bags of 23 kg each included on most fares to West Africa.",
        "Delta/Air France typically includes one or two bags depending on fare class. Verify before booking.",
        "Emirates and Qatar include two bags on most economy fares.",
        "Warning about overweight fees: Nigerian customs aside, airlines charge $100-200 per overweight bag. Weigh everything at home. If you are over, ship items separately — it is often cheaper than airport fees."
      ]
    },
    {
      id: "visa-docs",
      heading: "Visa and documentation",
      paragraphs: [
        "Nigerian citizens do not need a visa to enter Nigeria. Carry your Nigerian passport (must be valid for at least 6 months) or your US passport with a valid Nigerian visa.",
        "US citizens need a visa to visit Nigeria. Apply through the Nigerian embassy or consulate. Tourist visas require a letter of invitation from your host in Nigeria. Processing takes 1-2 weeks.",
        "Dual citizens: if you hold both US and Nigerian passports, enter and exit Nigeria on your Nigerian passport to avoid visa requirements.",
        "Yellow fever vaccination is required for entry into Nigeria. Carry your yellow card (International Certificate of Vaccination) — airlines may check before boarding, and Nigerian immigration will ask."
      ]
    },
    {
      id: "booking-tips",
      heading: "Booking tips for students",
      paragraphs: [
        "Compare all routing options. The cheapest fare might be on a less obvious routing. Use Google Flights to see all options at once.",
        "Check Ethiopian Airlines directly. Their website often has fares not shown on comparison sites. They also run student promotions occasionally.",
        "Book early for December. Cannot stress this enough — December fares to Nigeria sell out of cheap seats quickly. Book by September.",
        "Consider booking by phone. Complex itineraries, multi-city trips, or booking for a group are easier with an agent. FaresDream specializes in Africa routes and can find fares not available online."
      ]
    },
    {
      id: "faq",
      heading: "Frequently asked questions",
      paragraphs: [
        "What is the cheapest airline to Nigeria? Ethiopian Airlines typically offers the lowest fares from the USA to Lagos and Abuja.",
        "How long is the flight to Nigeria? Total travel time is 14-20 hours depending on the routing and layover length. No nonstop options exist currently.",
        "Can I bring electronics for family? Yes, but be aware of Nigerian customs. Personal items and reasonable gifts are fine. Large quantities of electronics may be questioned or taxed at customs.",
        "Is travel insurance necessary? Recommended, especially for students. It covers medical emergencies, trip cancellation, and lost luggage. Many policies cost under $50."
      ]
    }
  ],
  faqs: [
    { q: "What is the cheapest month to fly to Nigeria as a student?", a: "September through November typically offers the lowest fares. December is the most expensive due to holiday travel." },
    { q: "Which airline is best for student travel to Nigeria?", a: "Ethiopian Airlines often has the best combination of price and baggage allowance (two bags included)." },
    { q: "Do I need a yellow fever vaccine for Nigeria?", a: "Yes. Yellow fever vaccination is required. Carry your international vaccination certificate." },
    { q: "How far in advance should I book December flights to Nigeria?", a: "At least 2-3 months ahead, ideally by September. December is the busiest and most expensive time." }
  ],
  related: [
    { label: "Cheap flights to Lagos", href: "/destinations/lagos" },
    { label: "Ethiopian Airlines", href: "/airlines/ethiopian-airlines" },
    { label: "Book flights by phone", href: "/guides/book-flights-by-phone" },
  ],
};

export const studentPhilippinesGuide: Guide = {
  slug: "student-flights-to-philippines-from-usa",
  searchTo: "MNL",
  region: "International",
  photo: "https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg?auto=compress&cs=tinysrgb&w=1600&h=640&fit=crop",
  photoAlt: "Tropical beach in the Philippines",
  title: "Student Flights to the Philippines from the USA: Booking Guide for 2027",
  metaTitle: "Student Flights to Philippines from USA (2027 Guide) | FaresDream",
  description: "Complete guide to booking affordable flights to the Philippines as a student: best timing, baggage tips, and visa-free travel information.",
  published: "2026-12-24",
  updated: "2026-12-24",
  author: "FaresDream Travel Team",
  answer: "February through April offers the lowest fares to the Philippines. December/January is peak season — book by September. Philippine Airlines flies nonstop from LAX, SFO, and JFK with good baggage allowance. US citizens can stay 30 days visa-free.",
  keyFacts: [
    "February-April has the lowest fares",
    "December/January is most expensive (balikbayan travel)",
    "Philippine Airlines has nonstop USA-Manila flights",
    "US citizens: 30 days visa-free",
    "Balikbayan boxes are cheaper than overweight bags",
    "Asian carriers via Tokyo/Seoul/Hong Kong are competitive"
  ],
  sources: [
    { label: "Philippine Airlines baggage", url: "https://www.philippineairlines.com/baggage", checked: "2026-12-24" },
    { label: "US State Department - Philippines travel", url: "https://travel.state.gov/content/travel/en/international-travel/International-Travel-Country-Information-Pages/Philippines.html", checked: "2026-12-24" },
  ],
  sections: [
    {
      id: "intro",
      heading: "Flying to the Philippines as a student",
      paragraphs: [
        "The Filipino-American community is one of the largest Asian-American groups in the USA, and many students travel between the two countries regularly. Whether you are visiting family during breaks, returning home after graduation, or an American student traveling for study abroad, this guide helps you navigate booking flights to Manila and beyond.",
        "The good news: Philippine Airlines (PAL) operates nonstop flights from several US cities to Manila, making the journey more direct than many international destinations. Connecting options through Asia also offer competitive fares."
      ]
    },
    {
      id: "best-time",
      heading: "When to book student flights to the Philippines",
      paragraphs: [
        "December and January are peak season. Christmas and New Year are major holidays in the Philippines, and balikbayan (returning Filipinos) travel is intense. Fares spike starting November. Book by September for December travel.",
        "Summer (May-July) is also busy. School breaks in the US coincide with many Filipino students heading home. Book 6-8 weeks ahead.",
        "February through April offers better fares. After the holiday rush and before summer, this window typically has the lowest prices.",
        "Typhoon season (June-November) does not significantly affect fares, but weather delays are possible. Build buffer time into your plans."
      ]
    },
    {
      id: "routes",
      heading: "Best routes to the Philippines",
      paragraphs: [
        "Philippine Airlines nonstop: PAL flies nonstop from Los Angeles (LAX), San Francisco (SFO), New York (JFK), and other US cities to Manila (MNL). Flight time is 13-16 hours. This is the fastest option and often competitive on price.",
        "United via Guam: United flies through Guam (GUM) to Manila. Unusual routing but sometimes very affordable. Guam is US territory, so no immigration until Manila.",
        "Cathay Pacific via Hong Kong: Excellent service and often competitive fares. Hong Kong is a quick connection.",
        "EVA Air via Taipei: Another strong option. Taiwan is close to the Philippines, making connections efficient.",
        "Korean Air/Asiana via Seoul: Good fares and excellent service. Seoul connections are smooth.",
        "If traveling to cities beyond Manila — Cebu, Davao, Iloilo — you will likely connect through Manila or through an Asian hub with a Philippine carrier."
      ]
    },
    {
      id: "baggage",
      heading: "Baggage for balikbayan travel",
      paragraphs: [
        "Filipino travelers are known for the balikbayan box tradition — shipping boxes of goods to family. But checked luggage also tends to be heavy.",
        "Philippine Airlines allows two checked bags on US-Manila routes, typically 23 kg each. They understand their market.",
        "Asian carriers (Cathay, EVA, Korean) generally allow two bags on transpacific economy tickets.",
        "Balikbayan boxes: for truly heavy shipments, consider using a balikbayan box service like LBC, ForEx, or Atlas. They ship door-to-door and are often cheaper than paying airline overweight fees. Ship early — boxes take 6-8 weeks by sea.",
        "Tip: pack pasalubong (gifts) strategically. High-value items in your luggage; bulk items in a balikbayan box shipped ahead."
      ]
    },
    {
      id: "visa-docs",
      heading: "Visa and documentation",
      paragraphs: [
        "US passport holders can enter the Philippines visa-free for up to 30 days. No advance visa required. Your passport must be valid for at least 6 months beyond your stay.",
        "If staying longer than 30 days, you can extend at the Bureau of Immigration in the Philippines for up to 36 months total (with extensions).",
        "Filipino citizens (even with US citizenship) can enter on a Philippine passport with no visa needed, obviously.",
        "Dual US-Filipino citizens: carry both passports. Enter the Philippines on your Philippine passport if you have one; it simplifies things.",
        "Return or onward ticket: technically required for visa-free entry. Airlines may ask. If your return is uncertain, book a refundable ticket or a cheap onward flight to a nearby country."
      ]
    },
    {
      id: "booking-tips",
      heading: "Booking tips for students",
      paragraphs: [
        "Check Philippine Airlines directly. PAL often has promotions for balikbayan travelers not shown on comparison sites. Sign up for their email list.",
        "Compare connecting routes. Sometimes flying via Tokyo, Seoul, or Hong Kong is significantly cheaper than nonstop. The extra time may be worth the savings.",
        "Use flexible date search. Shifting by a few days can save hundreds, especially around Christmas.",
        "Book multi-city if visiting multiple islands. If you are going to Manila and then Cebu or Palawan, booking it as a multi-city itinerary may be cheaper than separate tickets.",
        "Call a travel agent for complex trips. Group bookings, multi-city with domestic Philippines flights, or last-minute travel are easier with help. FaresDream agents handle Philippines routes daily."
      ]
    },
    {
      id: "faq",
      heading: "Frequently asked questions",
      paragraphs: [
        "Is Philippine Airlines good? Yes. PAL has improved significantly and their nonstop US-Manila service is convenient. Baggage allowance is generous for balikbayan travelers.",
        "How long is the flight to Manila? Nonstop flights from the West Coast take about 13-15 hours. From the East Coast, 16-18 hours nonstop or 18-22 hours with a connection.",
        "Can I bring a lot of pasalubong? Yes, within your baggage allowance. For really large amounts, ship a balikbayan box ahead — it is cheaper and easier.",
        "Do I need vaccines for the Philippines? No required vaccines for entry from the USA. COVID requirements change, so check current rules before travel."
      ]
    }
  ],
  faqs: [
    { q: "What is the cheapest month to fly to the Philippines as a student?", a: "February through April typically offers the lowest fares. December and January are most expensive due to holiday travel." },
    { q: "Can I enter the Philippines without a visa?", a: "Yes. US passport holders can stay up to 30 days visa-free. Extensions are available at Philippine immigration." },
    { q: "Which airline is best for student travel to the Philippines?", a: "Philippine Airlines offers convenient nonstops from major US cities with good baggage allowance. Asian carriers via hubs are also competitive." },
    { q: "How do I ship a balikbayan box?", a: "Services like LBC, ForEx, and Atlas ship boxes door-to-door. Plan 6-8 weeks for sea shipping." }
  ],
  related: [
    { label: "Cheap flights to Manila", href: "/destinations/manila" },
    { label: "Philippine Airlines", href: "/airlines/philippine-airlines" },
    { label: "Book flights by phone", href: "/guides/book-flights-by-phone" },
  ],
};

export const studentGuides: Guide[] = [
  studentIndiaGuide,
  studentNigeriaGuide,
  studentPhilippinesGuide,
];

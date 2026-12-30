/**
 * Multi-city and group booking guides
 * Target: complex itinerary travelers who benefit from phone booking
 */
import type { Guide } from "@/lib/guides";

export const multiCityGuide: Guide = {
  slug: "how-to-book-multi-city-flights",
  searchTo: "LHR",
  region: "International",
  photo: "https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg?auto=compress&cs=tinysrgb&w=1600&h=640&fit=crop",
  photoAlt: "World map with travel routes",
  title: "How to Book Multi-City Flights: Complete Guide for 2027",
  metaTitle: "How to Book Multi-City Flights | Complete Guide 2027",
  description: "How to book multi-city flights for the best price: when to use multi-city search, when to book separate tickets, and when to call an agent.",
  published: "2026-12-24",
  updated: "2026-12-24",
  author: "FaresDream Travel Desk",
  answer: "Multi-city booking on one ticket makes sense for same-alliance flights and open-jaw itineraries. For 4+ cities or complex routings, calling a travel agent often finds cheaper fares than online search tools.",
  keyFacts: [
    "Multi-city is usually cheaper for open-jaw (fly into one city, out of another)",
    "Same airline alliance = one ticket usually cheaper",
    "Separate tickets may be better when budget airlines cover a leg",
    "4+ city itineraries: call an agent for better routing options",
    "Build in 3-4 hour buffer between separate-ticket flights"
  ],
  sources: [
    { label: "DOT - Air Travel Consumer Rights", url: "https://www.transportation.gov/individuals/aviation-consumer-protection/fly-rights", checked: "2026-12-24" },
  ],
  sections: [
    {
      id: "intro",
      heading: "What is multi-city booking?",
      paragraphs: [
        "Multi-city booking lets you fly into one city and out of another — or visit multiple destinations on one ticket. Instead of a simple round-trip (New York to London and back), you might fly New York to London, then London to Paris, then Paris back to New York.",
        "This is common for: European trips covering multiple countries, visiting family in one city then traveling elsewhere, business trips with multiple stops, and around-the-world itineraries.",
        "The question is always: should you book this as one multi-city ticket, separate one-way tickets, or call an agent? This guide explains when each option makes sense."
      ]
    },
    {
      id: "when-multi-city",
      heading: "When multi-city booking saves money",
      paragraphs: [
        "Multi-city booking on a single ticket makes sense when:",
        "Same airline alliance: If all your flights are on airlines in the same alliance (Star Alliance, oneworld, SkyTeam), multi-city is usually cheaper than separate tickets.",
        "Open-jaw itineraries: Flying into London and out of Paris is a classic open-jaw. Airlines price these reasonably because they can reposition aircraft.",
        "Long-haul + regional: Flying from the USA to Europe, then taking a cheap regional flight within Europe, then flying home from a different city. The long-haul portions benefit from multi-city pricing.",
        "Example: New York → London → Paris → New York as a multi-city ticket on British Airways might cost $800-1,200. Booking New York → London round-trip ($600) plus London → Paris separately ($100-200) might cost the same, but you lose the flexibility of a single itinerary."
      ]
    },
    {
      id: "when-separate",
      heading: "When separate one-way tickets are cheaper",
      paragraphs: [
        "Sometimes booking separate tickets beats multi-city:",
        "Budget airline segments: If Ryanair or EasyJet covers one leg for $30, it may be cheaper to book that separately even if the full itinerary costs more in pieces.",
        "Different alliances: If your ideal routing mixes American (oneworld) and United (Star Alliance), separate tickets may price better.",
        "Domestic + international: Flying domestically to your international gateway, then separate international flights, can sometimes save money compared to a through-ticket.",
        "Warning: Separate tickets mean separate check-in, separate baggage, and no rebooking protection if the first flight is delayed. Build in buffer time between flights — at least 3-4 hours internationally."
      ]
    },
    {
      id: "phone-booking",
      heading: "When to call an agent for multi-city",
      paragraphs: [
        "Complex itineraries are where phone booking provides the most value:",
        "Four or more cities: Online search tools struggle with complex routings. An agent can manually build an itinerary the website cannot.",
        "Mixed cabin classes: Business class on the long-haul, economy for shorter hops. Agents can price this easily; websites often cannot.",
        "Consolidator fares: Some multi-city routings are cheaper through consolidator inventory that is not online.",
        "Fare rules and flexibility: Agents can explain which ticket allows changes, which cities you can swap, and what happens if you miss a connection.",
        "Group travel: Multiple passengers on a complex multi-city itinerary is much easier by phone.",
        "FaresDream agents build multi-city itineraries daily. Call with your cities and dates — they can often find routings cheaper than the website shows."
      ]
    },
    {
      id: "how-to-search",
      heading: "How to search for multi-city flights",
      paragraphs: [
        "Google Flights: Select 'Multi-city' and add up to 5 flight segments. Good for comparing options but limited to what airlines publish online.",
        "Kayak/Skyscanner: Similar multi-city search. Worth comparing across sites as results differ.",
        "Airline websites: Major airlines have multi-city search. Best when you know you want to fly one alliance.",
        "ITA Matrix (matrix.itasoftware.com): Advanced tool for finding complex routings. Does not book but shows fares. Useful for research before calling an agent.",
        "Call an agent: Especially for 4+ cities or when online results seem expensive. Agents have access to inventory and pricing tools websites do not."
      ]
    },
    {
      id: "tips",
      heading: "Multi-city booking tips",
      paragraphs: [
        "Be flexible on order. Sometimes flying City A → City B → City C costs more than City A → City C → City B. If your schedule allows, check different orderings.",
        "Consider positioning flights. A cheap positioning flight (budget airline, train) to start or end your trip can unlock better long-haul pricing.",
        "Check total travel time. The cheapest multi-city option might have 12-hour layovers. Sometimes paying more saves a day of travel.",
        "Book early for peak season. Multi-city availability tightens faster than round-trip, especially in summer and December.",
        "Save your itinerary research. If you have been comparing options for hours, write down the best ones before calling an agent. They can verify and potentially beat those prices."
      ]
    },
    {
      id: "faq",
      heading: "Frequently asked questions",
      paragraphs: [
        "Can I add a stop to an existing round-trip ticket? Usually not without paying change fees and fare differences. It is often cheaper to cancel and rebook (if the ticket allows) or book a new multi-city ticket.",
        "What about baggage on multi-city? One ticket means baggage is usually checked through (though you may need to clear customs at certain points). Separate tickets require re-checking bags.",
        "Can I mix airlines on multi-city? Yes, if they are in the same alliance or have a codeshare. American → British Airways → Iberia on one ticket is possible. Completely unrelated airlines usually need separate tickets.",
        "How do I book multi-city to multiple continents? Possible but complex. This is where calling an agent really helps — around-the-world fares or multi-continental routings have many rules."
      ]
    }
  ],
  faqs: [
    { q: "Is multi-city cheaper than round-trip?", a: "Sometimes. If you are flying into one city and out of another (open-jaw), multi-city is often cheaper than buying two round-trips." },
    { q: "How many cities can I book on one ticket?", a: "Most airlines allow 4-6 segments. For more complex itineraries, call an agent who can build custom routings." },
    { q: "Should I book multi-city or separate tickets?", a: "Multi-city for same-alliance trips and protection if something goes wrong. Separate if budget airlines cover a leg cheaply." },
    { q: "Can a travel agent find cheaper multi-city fares?", a: "Often yes. Agents have access to consolidator inventory and can manually build routings websites miss." }
  ],
  related: [
    { label: "Book flights by phone", href: "/guides/book-flights-by-phone" },
    { label: "Are flights cheaper by phone?", href: "/guides/are-flights-cheaper-by-phone" },
    { label: "Consolidator fares explained", href: "/guides/consolidator-fares-explained" },
  ],
};

export const groupTravelGuide: Guide = {
  slug: "how-to-book-group-flights",
  searchTo: "LHR",
  region: "International",
  photo: "https://images.pexels.com/photos/1004409/pexels-photo-1004409.jpeg?auto=compress&cs=tinysrgb&w=1600&h=640&fit=crop",
  photoAlt: "Group of travelers at airport",
  title: "How to Book Group Flights: Guide for 10+ Travelers in 2027",
  metaTitle: "How to Book Group Flights | Guide for 10+ Travelers 2027",
  description: "How to book flights for groups of 10 or more: group desk rates, deposit policies, name changes, and when to call an agent instead of booking online.",
  published: "2026-12-24",
  updated: "2026-12-24",
  author: "FaresDream Travel Desk",
  answer: "Groups of 10+ passengers can get special airline group rates with deposits (instead of full payment), locked fares, and name-change flexibility. Contact airline group desks or a travel agent 3-6 months ahead for best rates.",
  keyFacts: [
    "Minimum group size: usually 10 passengers",
    "Deposit holds fare; full payment due 30-60 days before departure",
    "Name changes allowed until 7-30 days before departure",
    "Book 3-6 months ahead; 6+ months for large groups",
    "Travel agents can compare quotes from multiple airlines"
  ],
  sources: [
    { label: "DOT - Air Travel Consumer Rights", url: "https://www.transportation.gov/individuals/aviation-consumer-protection/fly-rights", checked: "2026-12-24" },
  ],
  sections: [
    {
      id: "intro",
      heading: "Booking flights for groups",
      paragraphs: [
        "Planning travel for 10 or more people — whether for a wedding, family reunion, sports team, corporate retreat, or tour group — requires a different approach than individual booking. Most airlines will not let you book more than 9 passengers online, and even if they did, group pricing and policies are often better.",
        "This guide covers how group airfare works, when to use airline group desks versus travel agents, and how to manage the complexity of booking for many travelers."
      ]
    },
    {
      id: "how-group-works",
      heading: "How group airfare pricing works",
      paragraphs: [
        "Groups of 10+ passengers can request special group rates from airlines. Here is how it typically works:",
        "Request a quote: Contact the airline's group desk or a travel agent with your group size, travel dates, and routing. The airline responds with a custom quote.",
        "Deposit holds the fare: Unlike individual tickets, group fares are held with a deposit (often a percentage of the total) rather than full payment. The fare is locked for all seats.",
        "Name changes allowed: Group tickets typically allow name changes up until a deadline (often 7-30 days before departure). Useful when you do not have all travelers confirmed yet.",
        "Payment deadline: Full payment is due by a specified date, usually 30-60 days before departure. After that, unsold seats in your block are released."
      ]
    },
    {
      id: "airline-vs-agent",
      heading: "Airline group desk vs. travel agent",
      paragraphs: [
        "Airline group desk: You contact the airline directly (United Group Desk, Delta Group Travel, etc.). You get a quote for their flights only. Best when you are loyal to one airline or specific about your carrier.",
        "Travel agent: An agent can request quotes from multiple airlines simultaneously and compare. They can also access consolidator group rates and handle complex itineraries. Best for price shopping or international travel.",
        "For domestic groups, either approach works. For international groups or complex routings, a travel agent usually saves time and money.",
        "FaresDream handles group travel regularly. Call with your group details and we will request quotes from multiple carriers and present the best options."
      ]
    },
    {
      id: "timeline",
      heading: "When to start booking group travel",
      paragraphs: [
        "6+ months ahead: Ideal for large groups (25+) or peak travel times (summer, holidays). More availability, better rates.",
        "3-6 months ahead: Standard timeline for most groups. Good availability for off-peak travel.",
        "1-3 months ahead: Possible but selection is limited. Group rates may not be available; you might need to book at individual fares.",
        "Less than 1 month: Difficult. Most airlines will not offer group rates this close to departure. You may need to book individual tickets, which can be more expensive and logistically challenging."
      ]
    },
    {
      id: "tips",
      heading: "Tips for group travel booking",
      paragraphs: [
        "Get firm numbers early. Even with name-change flexibility, group pricing is based on a specific number of seats. Adding seats later may cost more or be unavailable.",
        "Consider a contract. For large groups, written agreements about cancellation policies, payment schedules, and refund rules protect everyone.",
        "Collect passport info early. International travel requires exact passenger names matching passports. Misspellings cause problems.",
        "Assign a group coordinator. One person should manage communication with the airline/agent, collect payments, and distribute information. This saves confusion.",
        "Build in flexibility. If some travelers are uncertain, ask about policies for reducing the group size. Some airlines allow dropping a portion of seats without penalty.",
        "Ask about seating. Groups can often request seats together. Confirm this when booking, especially on airlines with assigned seating."
      ]
    },
    {
      id: "weddings",
      heading: "Wedding and event travel",
      paragraphs: [
        "Destination weddings often involve flying guests from multiple origin cities. Options include:",
        "Group block from one city: If most guests are coming from the same place, a single group fare makes sense.",
        "Individual booking with discounts: Some airlines offer discount codes for event travel. Guests book individually but get a reduced rate.",
        "Travel agent coordination: An agent can help guests from different cities and provide a single point of contact for questions.",
        "Start early for wedding travel — venue booking timelines mean you often know the date 12+ months ahead, which is plenty of time to secure group rates."
      ]
    },
    {
      id: "faq",
      heading: "Frequently asked questions",
      paragraphs: [
        "What is the minimum size for a group fare? Usually 10 passengers, though some airlines or routes require 15-20 minimum.",
        "Can different people pay separately? Varies by airline and agent. Some allow split payments; others require one payment source. Ask upfront.",
        "What happens if someone cancels? Group policies are usually more flexible than individual tickets. Many allow name changes or partial refunds until a deadline.",
        "Are group fares always cheaper? Not always. Sometimes individual sale fares beat group rates, especially for small groups (10-15). A good agent will compare both options."
      ]
    }
  ],
  faqs: [
    { q: "How many people is a group flight?", a: "Most airlines require a minimum of 10 passengers for group rates. Some require 15-20 for certain routes." },
    { q: "How far in advance should I book group travel?", a: "3-6 months is standard. For large groups or peak dates, start 6+ months ahead." },
    { q: "Can I change names on group tickets?", a: "Yes, most group tickets allow name changes until 7-30 days before departure, depending on the airline." },
    { q: "Is it cheaper to book as a group?", a: "Usually, but not always. Group rates include flexibility that individual fares do not. Compare both options." }
  ],
  related: [
    { label: "Book flights by phone", href: "/guides/book-flights-by-phone" },
    { label: "Multi-city flights", href: "/guides/how-to-book-multi-city-flights" },
    { label: "Consolidator fares explained", href: "/guides/consolidator-fares-explained" },
  ],
};

export const multiCityGuides: Guide[] = [
  multiCityGuide,
  groupTravelGuide,
];

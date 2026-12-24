/**
 * /guides/consolidator-fares-explained
 *
 * Explains what consolidator/wholesale fares are and whether they're legit.
 * This is FaresDream's model - important for trust building.
 */
import type { Guide } from "@/lib/guides";

export const consolidatorFaresGuide: Guide = {
  slug: "consolidator-fares-explained",
  searchTo: "",
  region: "International",
  photo: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1600&h=640&fit=crop",
  photoAlt: "Business meeting discussing travel arrangements",
  title: "Consolidator Fares Explained: Are Wholesale Airfares Legit?",
  metaTitle: "Consolidator Fares Explained: Are They Legit? (2027) | FaresDream",
  description:
    "What are consolidator fares? Are wholesale airfares legitimate? We explain how consolidators work, when they save money, and how to avoid scams.",
  published: "2026-12-23",
  updated: "2026-12-23",
  author: "FaresDream Travel Team",
  authorBio:
    "FaresDream is a licensed consolidator with access to wholesale airfares. This guide explains how our industry works.",
  answer:
    "Consolidator fares are wholesale airfares sold by travel agencies who've negotiated bulk rates with airlines. They're completely legitimate—you get a real ticket issued by the airline. Consolidator fares are often cheaper than published fares, especially for international business class. The catch: they may have stricter change/cancellation rules and don't earn full frequent flyer miles.",
  keyFacts: [
    "Consolidator fares = wholesale prices negotiated with airlines",
    "Completely legitimate: you get a real airline ticket",
    "Often often cheaper than published international fares",
    "Best for: international flights, business class, complex itineraries",
    "Trade-offs: may have stricter rules, reduced miles",
    "Only through travel agencies—not on airline websites",
  ],
  sections: [
    {
      id: "what-is-consolidator",
      heading: "What is a consolidator fare?",
      paragraphs: [
        "Airlines sell seats two ways: at published prices (what you see online) and at net prices (wholesale rates to travel agencies). A consolidator is a travel agency with contracts to buy seats at these net prices.",
        "When you book through a consolidator, you get a real airline ticket—same plane, same seat, same flight number. The airline issues the ticket. The difference is the price you paid and some fare rules.",
        "Think of it like wholesale vs. retail: a small store pays wholesale for inventory, then marks it up for retail customers. Airlines do the same thing with seats. Consolidators buy at wholesale and sell below retail—making money on volume, not markup.",
      ],
    },
    {
      id: "how-consolidators-work",
      heading: "How consolidator pricing works",
      paragraphs: [
        "Airlines have an inventory problem: empty seats have zero value once the plane takes off. So they'd rather sell a seat at a discount than have it fly empty.",
        "Airlines contract with consolidators to sell seats at net rates—often well below published fares. The consolidator sells those seats to travelers at a markup, but still below published prices.",
        "Example: An airline publishes a business class fare at $5,000. The consolidator's net rate is $3,500. The consolidator sells the ticket for $4,200. Everyone wins: the airline fills the seat, the consolidator makes $700, and you save $800.",
      ],
    },
    {
      id: "when-cheaper",
      heading: "When consolidator fares are cheaper",
      paragraphs: [
        "Consolidator fares don't beat every published fare. They're most competitive in these situations:",
      ],
      bullets: [
        "International flights: especially long-haul to Asia, Africa, Middle East, South America",
        "Business and first class: savings can be $1,000+ vs. published fares",
        "Peak travel periods: when published prices spike, consolidator rates may hold steadier",
        "Multi-city itineraries: consolidators can build complex trips cheaper than airline websites",
        "Last-minute international: sometimes better than airline's last-minute published fares",
      ],
    },
    {
      id: "when-not-cheaper",
      heading: "When consolidator fares don't help",
      paragraphs: [
        "Don't expect consolidator savings on:",
      ],
      bullets: [
        "US domestic flights: airline competition keeps published fares low; consolidator margins are thin",
        "Basic economy fares: airlines don't offer net rates on their cheapest product",
        "Sale fares: published promotional fares may beat consolidator rates",
        "Southwest: they don't work with consolidators (no net fares)",
        "Very short notice: sometimes the published fare is already the best deal",
      ],
    },
    {
      id: "trade-offs",
      heading: "The trade-offs of consolidator fares",
      paragraphs: [
        "Consolidator fares come with some limitations:",
      ],
      bullets: [
        "Change/cancellation rules: often stricter than published fares; some are non-refundable, non-changeable",
        "Frequent flyer miles: you'll usually earn reduced miles (fewer miles than the published fare would earn)",
        "Elite benefits: may not earn elite qualifying miles/segments",
        "Seat selection: sometimes no advance seat selection; assigned at check-in",
        "Upgrades: may not be eligible for paid or complimentary upgrades",
        "Airline support: for changes, you may need to contact the consolidator, not the airline",
      ],
    },
    {
      id: "are-they-legit",
      heading: "Are consolidator fares legitimate?",
      paragraphs: [
        "Yes. Consolidator fares are 100% legitimate. The ticket is issued by the airline, your reservation is in the airline's system, and you fly on a normal commercial flight.",
        "Consolidators have existed for decades. Major airlines actively work with consolidators to fill seats. It's a normal part of the airline industry.",
        "That said, like any industry, there are good actors and bad actors. Stick with established, licensed agencies.",
      ],
    },
    {
      id: "how-to-verify",
      heading: "How to verify a consolidator is legitimate",
      paragraphs: [
        "Before booking with any consolidator or travel agency:",
      ],
      bullets: [
        "Check for accreditation: ARC (Airlines Reporting Corporation) or IATAN in the US",
        "Verify the business: look up their registration, Better Business Bureau rating, and reviews",
        "Get confirmation in writing: ticket number, airline confirmation code, fare rules",
        "Verify with the airline: after booking, call the airline with your confirmation code to verify the ticket exists",
        "Pay by credit card: protects you if something goes wrong",
        "Be wary of prices too good to be true: 70% off is a red flag",
      ],
    },
    {
      id: "consolidator-vs-ota",
      heading: "Consolidator vs. online travel agency (OTA)",
      paragraphs: [
        "Not all travel agencies are consolidators. Here's the difference:",
        "Online travel agencies (Expedia, Booking, etc.): aggregate published fares from airlines. They earn commission on sales but don't have net-rate contracts. Prices are similar to airline websites.",
        "Consolidators: have negotiated net rates with specific airlines. Prices may be lower than OTAs or airline websites, especially for international premium cabins.",
        "Some agencies are both—they sell published fares AND have consolidator contracts for certain routes.",
      ],
    },
    {
      id: "how-to-book",
      heading: "How to book a consolidator fare",
      paragraphs: [
        "You can't book consolidator fares on airline websites—they only sell published fares. Here's how to find consolidator rates:",
      ],
      bullets: [
        "Call a consolidator directly: agencies like FaresDream can quote net rates by phone",
        "Compare to online prices: always check Google Flights and airline sites first so you know if the consolidator rate is actually better",
        "Ask about fare rules: understand change/cancellation policies before booking",
        "Get everything in writing: confirmation number, ticket number, total price, fare rules",
      ],
    },
    {
      id: "faresdream-model",
      heading: "How FaresDream works",
      paragraphs: [
        "FaresDream is a licensed consolidator with ARC accreditation. We have net-rate contracts with major airlines for international routes.",
        "When you call us, we check both published fares and our consolidator rates, then quote you the lower option. If the published fare is cheaper (it happens), we'll tell you—and book that instead.",
        "Our agents are available 24/7 at +1-888-596-7882. We don't charge a phone booking fee.",
      ],
    },
  ],
  faqs: [
    {
      q: "Are consolidator tickets real airline tickets?",
      a: "Yes. The ticket is issued by the airline and shows in their system. You check in, board, and fly like any other passenger.",
    },
    {
      q: "Will I earn frequent flyer miles on a consolidator ticket?",
      a: "Usually yes, but often at a reduced rate (a reduced rate compared to published fare tickets). Elite qualifying miles may not apply. Check before booking if miles matter to you.",
    },
    {
      q: "Can I choose my seat with a consolidator fare?",
      a: "It depends on the fare. Some allow advance seat selection; others assign seats at check-in. Ask before booking.",
    },
    {
      q: "What happens if I need to cancel a consolidator ticket?",
      a: "Cancellation rules vary by fare. Many consolidator fares are non-refundable. Some allow changes with a fee. Always confirm the rules before booking.",
    },
    {
      q: "Why don't airlines just sell at consolidator prices to everyone?",
      a: "Airlines use pricing tiers to maximize revenue. Business travelers who book last-minute pay more; leisure travelers who book early pay less. Consolidator fares are another tier—traded off against restrictions.",
    },
    {
      q: "How much can I save with a consolidator fare?",
      a: "Savings vary by route and class. International business class often saves $500-$2,000+. Economy savings are smaller, typically modest when available.",
    },
    {
      q: "Is FaresDream a consolidator?",
      a: "Yes. FaresDream is a licensed consolidator with ARC accreditation and net-rate contracts with major international airlines.",
    },
    {
      q: "Can I book consolidator fares online?",
      a: "Some agencies offer online booking for consolidator fares. Others require a phone call because the rates aren't in public systems. FaresDream offers both options.",
    },
  ],
  sources: [
    {
      label: "ARC – Airlines Reporting Corporation",
      url: "https://www2.arccorp.com/",
      checked: "2026-12-23",
    },
    {
      label: "DOT – Air Travel Consumer Rights",
      url: "https://www.transportation.gov/individuals/aviation-consumer-protection",
      checked: "2026-12-23",
    },
  ],
  related: [
    { label: "Are flights cheaper by phone?", href: "/guides/are-flights-cheaper-by-phone" },
    { label: "How to book flights by phone", href: "/guides/book-flights-by-phone" },
    { label: "Compare cheap flights", href: "/" },
  ],
};

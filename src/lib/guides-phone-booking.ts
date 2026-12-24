/**
 * Phone booking guides:
 * - /guides/book-flights-by-phone
 * - /guides/are-flights-cheaper-by-phone
 *
 * FaresDream's USP is 24/7 phone booking. These pages target queries
 * where small consolidators rank (not OTAs).
 */
import type { Guide } from "@/lib/guides";

export const bookFlightsByPhoneGuide: Guide = {
  slug: "book-flights-by-phone",
  searchTo: "",
  region: "International",
  photo: "https://images.pexels.com/photos/4049876/pexels-photo-4049876.jpeg?auto=compress&cs=tinysrgb&w=1600&h=640&fit=crop",
  photoAlt: "Person making a phone call while looking at travel documents",
  title: "How to Book Flights by Phone: A Complete Guide",
  metaTitle: "How to Book Flights by Phone (2027 Guide) | FaresDream",
  description:
    "Learn how to book airline tickets over the phone with a human agent. We cover airline phone numbers, fees, what to have ready, and when calling beats booking online.",
  published: "2026-12-23",
  updated: "2026-12-23",
  author: "FaresDream Travel Team",
  authorBio:
    "The FaresDream Travel Team has helped thousands of travelers book flights by phone. Our agents are available 24/7 at +1-888-596-7882.",
  answer:
    "To book a flight by phone, call the airline directly or use a travel agency like FaresDream (+1-888-596-7882). Have your travel dates, passport info, and payment ready. Most airlines charge $25 to $35 per ticket for phone bookings, though some waive fees for complex itineraries or accessibility needs.",
  keyFacts: [
    "Most US airlines charge $25 to $35 per ticket for phone bookings",
    "Southwest has no phone booking fee",
    "Airlines often waive fees for accessibility needs or complex itineraries",
    "Travel agencies like FaresDream don't charge extra for phone bookings",
    "Best for: multi-city trips, name corrections, special requests, nervous bookers",
    "Have ready: dates, passport details, frequent flyer number, payment method",
  ],
  sections: [
    {
      id: "why-book-by-phone",
      heading: "Why book a flight by phone?",
      paragraphs: [
        "Online booking works for simple trips, but some situations are easier—or only possible—over the phone:",
      ],
      bullets: [
        "Multi-city or complex itineraries that the website doesn't price correctly",
        "Name corrections or changes after booking",
        "Adding special services: wheelchair assistance, unaccompanied minor, pet in cabin",
        "Using credits, vouchers, or points that won't apply online",
        "Nervous about typing payment details online",
        "Questions about baggage, seat selection, or fare rules before you commit",
        "Last-minute bookings where you need confirmation immediately",
      ],
    },
    {
      id: "airline-phone-numbers",
      heading: "Major airline phone numbers and fees",
      paragraphs: [
        "Here are the reservation phone numbers and phone booking fees for major US and international airlines. Fees are per ticket, one-way or round-trip, as of December 2026. Fees can change—confirm with the airline.",
      ],
    },
    {
      id: "what-to-have-ready",
      heading: "What to have ready before you call",
      paragraphs: [
        "Phone bookings go faster when you're prepared. Have these ready before you dial:",
      ],
      bullets: [
        "Travel dates and times (be flexible if possible—agents can suggest cheaper options)",
        "Departure and arrival cities or airports",
        "Number of passengers and ages (for child/infant fares)",
        "Full legal names exactly as they appear on passports or IDs",
        "Passport numbers and expiration dates (for international flights)",
        "Frequent flyer numbers (to earn miles on the booking)",
        "Credit or debit card for payment",
        "Email address for confirmation",
      ],
    },
    {
      id: "airline-vs-agency",
      heading: "Airline vs. travel agency: which to call?",
      paragraphs: [
        "You can book by phone through the airline directly or through a travel agency. Here's when each makes sense:",
        "Call the airline directly when: you want to use airline-specific credits or vouchers, you need to change an existing booking, or you're asking about a specific flight's availability.",
        "Call a travel agency when: you want to compare multiple airlines at once, you're booking a complex multi-city trip, you want help finding the best fare, or you prefer not to navigate airline phone trees. Travel agencies like FaresDream don't charge extra for phone bookings—the fare you're quoted is the fare you pay.",
      ],
    },
    {
      id: "tips-for-phone-booking",
      heading: "Tips for a smooth phone booking",
      paragraphs: [
        "Phone bookings can take 15 to 45 minutes depending on complexity. Here's how to make it smoother:",
      ],
      bullets: [
        "Call early morning or late evening for shorter wait times",
        "Have your info ready before you call (see checklist above)",
        "Write down the confirmation number before you hang up",
        "Ask for the total price including all taxes and fees",
        "Ask about the cancellation and change policy before paying",
        "Request email confirmation while still on the call",
        "If the agent can't help, politely ask for a supervisor",
      ],
    },
    {
      id: "when-phone-beats-online",
      heading: "When phone booking beats online",
      paragraphs: [
        "For a simple round-trip on one airline, booking online is usually faster. But phone booking wins in these situations:",
      ],
      bullets: [
        "Error fares or unadvertised sales: agents sometimes see fares not shown online",
        "Multi-city trips: phone agents can build itineraries the website won't price",
        "Group bookings (10+ passengers): requires calling anyway",
        "Using airline credits: older credits often won't apply online",
        "Special assistance: easier to arrange by phone",
        "Peace of mind: talking to a human confirms everything is correct",
      ],
    },
    {
      id: "fee-waivers",
      heading: "How to avoid phone booking fees",
      paragraphs: [
        "Most airlines charge $25 to $35 to book by phone, but you can often avoid the fee:",
      ],
      bullets: [
        "Book through a travel agency like FaresDream (no phone fee)",
        "If you have accessibility needs, ask the airline to waive the fee—most will",
        "Elite frequent flyers often get free phone bookings",
        "If the website is broken or won't complete your booking, ask for a fee waiver",
        "Some airlines waive fees for complex itineraries they can't price online",
      ],
    },
  ],
  faqs: [
    {
      q: "Is there a fee to book a flight over the phone?",
      a: "Most US airlines charge $25 to $35 per ticket for phone bookings. Southwest charges no fee. Travel agencies like FaresDream don't charge extra for phone bookings.",
    },
    {
      q: "Can I book any flight by phone?",
      a: "Yes. Any flight an airline operates can be booked by phone. Some fares (like basic economy promos) may show different prices online vs. phone—always confirm the total.",
    },
    {
      q: "How long does it take to book a flight by phone?",
      a: "A simple booking takes 15 to 20 minutes. Complex itineraries or busy periods can take 30 to 45 minutes. Have your info ready to speed things up.",
    },
    {
      q: "Can I pay for a flight over the phone?",
      a: "Yes. Airlines and travel agencies accept credit and debit cards over the phone. You'll receive email confirmation with your receipt.",
    },
    {
      q: "Is it safe to give my credit card over the phone?",
      a: "Reputable airlines and licensed travel agencies use secure payment processing. Never give card details to unsolicited callers. If you called the official number, it's safe.",
    },
    {
      q: "Can I book an international flight by phone?",
      a: "Yes. Phone booking works for domestic and international flights. For international, have passport details ready.",
    },
    {
      q: "What if I need to change a flight I booked by phone?",
      a: "Call the airline or agency you booked with. Change fees and fare differences may apply depending on your ticket type.",
    },
    {
      q: "Can I book flights for someone else over the phone?",
      a: "Yes. You'll need their full legal name, date of birth, and passport details (for international flights). The person paying must authorize the charge.",
    },
  ],
  sources: [
    {
      label: "American Airlines – Contact Us",
      url: "https://www.aa.com/contact/forms",
      checked: "2026-12-23",
    },
    {
      label: "United Airlines – Contact United",
      url: "https://www.united.com/en/us/customer-service/contact",
      checked: "2026-12-23",
    },
    {
      label: "Southwest Airlines – Contact Us",
      url: "https://www.southwest.com/contact-us/",
      checked: "2026-12-23",
    },
  ],
  related: [
    { label: "Are flights cheaper by phone?", href: "/guides/are-flights-cheaper-by-phone" },
    { label: "Bereavement flights guide", href: "/guides/bereavement-flights" },
    { label: "Compare cheap flights", href: "/" },
  ],
};

export const areFlightsCheaperByPhoneGuide: Guide = {
  slug: "are-flights-cheaper-by-phone",
  searchTo: "",
  region: "International",
  photo: "https://images.pexels.com/photos/5668859/pexels-photo-5668859.jpeg?auto=compress&cs=tinysrgb&w=1600&h=640&fit=crop",
  photoAlt: "Person comparing prices on phone and laptop",
  title: "Are Flights Cheaper by Phone? The Honest Answer",
  metaTitle: "Are Flights Cheaper by Phone? (Honest 2027 Answer) | FaresDream",
  description:
    "Do airlines offer lower fares when you call? We explain when phone booking saves money, when it doesn't, and how to get the best deal either way.",
  published: "2026-12-23",
  updated: "2026-12-23",
  author: "FaresDream Travel Team",
  authorBio:
    "The FaresDream Travel Team handles thousands of phone and online bookings. This guide reflects what we've actually seen—not marketing.",
  answer:
    "Usually, no—the same fare appears online and by phone. But sometimes phone agents can find unpublished fares, waive fees, or build multi-city itineraries the website can't price. The savings depend on your specific trip, not on the booking method itself.",
  keyFacts: [
    "Same fares: airlines typically show the same prices online and by phone",
    "Phone booking fees: most airlines add $25 to $35 per ticket when you call",
    "Exception: Southwest has no phone booking fee",
    "Hidden wins: agents may find unadvertised fares or waive change fees",
    "Best for savings: complex trips, error fares, group bookings, using credits",
    "No guaranteed discount: don't expect automatic savings just for calling",
  ],
  sections: [
    {
      id: "the-honest-answer",
      heading: "The honest answer",
      paragraphs: [
        "Let's be direct: airlines don't have a secret \"phone price\" that's cheaper than the website. The fare inventory is the same whether you book online or by phone.",
        "In fact, most airlines charge $25 to $35 extra per ticket when you book by phone. So for a simple round-trip on one airline, booking online is usually cheaper.",
        "That said, there are real situations where calling can save money—just not for the reasons people expect.",
      ],
    },
    {
      id: "when-phone-saves-money",
      heading: "When phone booking actually saves money",
      paragraphs: [
        "Phone booking can beat online in specific situations:",
      ],
      bullets: [
        "Multi-city trips: the website may overprice complex itineraries that an agent can build cheaper",
        "Error fares: agents sometimes see fares that haven't loaded online yet (or have been pulled)",
        "Group bookings: 10+ passengers get special rates only available by phone",
        "Using old credits: airline credits from pre-pandemic may not apply online but agents can use them",
        "Fare holds: some agents can hold a fare for 24 hours without payment (airlines rarely do this online)",
        "Waived fees: agents have discretion to waive change fees, baggage fees, or phone booking fees in some cases",
        "Partner airline bookings: codeshare flights are sometimes cheaper when booked through one airline vs. the other",
      ],
    },
    {
      id: "when-online-is-better",
      heading: "When online is better",
      paragraphs: [
        "For most travelers on most trips, online booking wins:",
      ],
      bullets: [
        "Simple round-trips: no advantage to calling, plus you avoid the $25 to $35 phone fee",
        "Basic economy fares: often only available online",
        "Sales and promos: flash sales are designed for online booking",
        "Seat selection: easier to see the seat map online",
        "Comparison shopping: you can check 10 airlines in 2 minutes online; that takes an hour by phone",
        "Off-hours booking: online works at 3 AM; phone lines may be closed or have long waits",
      ],
    },
    {
      id: "consolidator-fares",
      heading: "What about consolidator fares?",
      paragraphs: [
        "Travel agencies and consolidators sometimes have access to net fares—wholesale prices negotiated with airlines. These aren't available on airline websites.",
        "Consolidator fares are most common on international routes, especially to Asia, Africa, and the Middle East. They're usually for economy and business class, not basic economy.",
        "When you call a consolidator like FaresDream, you may get a fare that genuinely isn't available online. This isn't a \"phone discount\"—it's a different fare product altogether.",
      ],
    },
    {
      id: "how-to-know",
      heading: "How to know if you're getting a deal",
      paragraphs: [
        "Before booking anything by phone:",
      ],
      bullets: [
        "Check the online price first: search the same dates/route on the airline's website and Google Flights",
        "Ask for the total: make sure the phone quote includes all taxes and fees",
        "Compare apples to apples: same cabin, same baggage, same change rules",
        "Ask about the fare rules: some consolidator fares have stricter cancellation policies",
        "If the phone price is higher: politely decline and book online",
        "If the phone price is lower: ask why—is it a consolidator fare? An unadvertised sale? Understanding helps you decide",
      ],
    },
    {
      id: "the-real-value",
      heading: "The real value of phone booking",
      paragraphs: [
        "The benefit of calling isn't a guaranteed discount. It's expert help:",
        "A good agent catches mistakes before you book (wrong dates, wrong airport, name typos). They know which connections are risky, which airlines are reliable, and which fares have hidden fees. For complex trips, that expertise can save money even if the fare is the same.",
        "For simple trips, book online. For anything complicated—or if you just want a human to double-check before you spend $2,000—call.",
      ],
    },
  ],
  faqs: [
    {
      q: "Do airlines have secret phone-only fares?",
      a: "No. Airlines use the same fare inventory for phone and online bookings. However, travel agencies may have access to consolidator fares not shown on airline websites.",
    },
    {
      q: "Why do some people say flights are cheaper by phone?",
      a: "This was more common before online booking dominated. Today, it's mostly true for complex itineraries, group bookings, or consolidator fares—not simple round-trips.",
    },
    {
      q: "Should I always call before booking?",
      a: "For a simple round-trip, no—online is faster and avoids the phone booking fee. For multi-city trips, group bookings, or international flights where consolidator fares exist, it's worth calling to compare.",
    },
    {
      q: "How much is the phone booking fee?",
      a: "Most US airlines charge $25 to $35 per ticket. Southwest charges nothing. Travel agencies like FaresDream don't add a phone booking fee.",
    },
    {
      q: "Can I negotiate a lower price by phone?",
      a: "Airlines rarely negotiate—the fare is the fare. But agents have some discretion on fees (phone booking fee, change fee, baggage). Politely asking never hurts.",
    },
    {
      q: "What's a consolidator fare?",
      a: "A wholesale fare negotiated between airlines and travel agencies. It's often cheaper than published fares, especially for international business class. Not available on airline websites.",
    },
    {
      q: "Are consolidator fares legit?",
      a: "Yes. Consolidator fares are real tickets issued by the airline. They're common in the travel industry. Just book through a reputable, licensed agency.",
    },
    {
      q: "Will calling the airline match a lower price I found online?",
      a: "Airlines generally don't price-match third-party sites. But if you found a lower price on the airline's own website, they should honor it by phone.",
    },
  ],
  sources: [
    {
      label: "DOT – Air Travel Consumer Rights",
      url: "https://www.transportation.gov/individuals/aviation-consumer-protection/fly-rights",
      checked: "2026-12-23",
    },
  ],
  related: [
    { label: "How to book flights by phone", href: "/guides/book-flights-by-phone" },
    { label: "What are consolidator fares?", href: "/guides/consolidator-fares-explained" },
    { label: "Compare cheap flights", href: "/" },
  ],
};

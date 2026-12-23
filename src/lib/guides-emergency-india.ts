/**
 * /guides/last-minute-emergency-flights-to-india-from-usa
 *
 * Emergency/last-minute travel guide for India from USA.
 * Fare-free approach (no API data yet); focuses on visa, documents, and booking process.
 * QA passed Dec 5, 2026. Approved by Viney Dec 23, 2026.
 */
import type { Guide } from "@/lib/guides";

export const emergencyIndiaGuide: Guide = {
  slug: "last-minute-emergency-flights-to-india-from-usa",
  searchTo: "DEL",
  region: "International",
  photo: "https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg?auto=compress&cs=tinysrgb&w=1600&h=640&fit=crop",
  photoAlt: "The Taj Mahal in Agra, India",
  title: "Last-Minute and Emergency Flights to India from the USA",
  metaTitle: "Last-Minute & Emergency Flights to India from the USA | FaresDream",
  description:
    "How to get to India fast from the USA: nonstop gateways, one-way vs round trip, emergency visas, bereavement policies and getting help booking by phone.",
  published: "2026-12-23",
  updated: "2026-12-23",
  author: "FaresDream Travel Team",
  authorBio:
    "The FaresDream Travel Team wrote this guide for travelers who need to reach India within about two weeks. Entry and visa facts come from the US State Department and the Government of India e-Visa portal. We update the guide when official sources change.",
  answer:
    "If you need to fly to India urgently: first check your passport and visa status (US citizens need a valid passport plus an Indian visa or OCI card), then search for the next available flight. A nonstop to Delhi or Mumbai is fastest; if none fits your dates, one-stop routes through Dubai, Doha or Abu Dhabi are common alternatives.",
  keyFacts: [
    "US citizens need a valid passport + Indian visa or OCI card to enter AND exit India",
    "e-Visa must be applied for at least 4 days before arrival",
    "Nonstop flights: JFK, EWR, ORD, SFO, LAX to Delhi (DEL) or Mumbai (BOM)",
    "One-stop alternatives: Emirates via Dubai, Qatar via Doha, Etihad via Abu Dhabi",
    "One-way tickets work well when return date is unknown",
    "Bereavement fares: not widely available; ask airline directly",
  ],
  sections: [
    {
      id: "first-24-hours",
      heading: "First 24 hours: what to sort before you book",
      paragraphs: [
        "Before you pay for a ticket, confirm you can actually board the flight and enter India. Missing a document means missing the flight—or being denied entry on arrival.",
      ],
      bullets: [
        "Check your US passport expiry: India requires at least 6 months validity at time of visa application.",
        "Check your visa or OCI card: US citizens must have a valid Indian visa OR an Overseas Citizen of India (OCI) card to enter AND exit India, according to the US State Department.",
        "No valid visa? Apply for an e-Visa on the Government of India e-Visa portal—but the application must be submitted at least 4 days before arrival.",
        "Need to arrive in less than 4 days? Contact the Embassy of India in Washington, DC, or your nearest Consulate General of India before booking a non-refundable ticket.",
        "Emergency US passport: if your passport is expired or missing, contact the State Department's emergency passport line.",
        "Once documents are sorted, search for the next available flight.",
      ],
    },
    {
      id: "fastest-routes",
      heading: "Fastest routes: nonstop vs one-stop",
      paragraphs: [
        "A nonstop flight from a US gateway to Delhi (DEL) or Mumbai (BOM) is the fastest way to reach India. Flight times run 14–17 hours depending on the route.",
        "If no nonstop seat fits your dates, one-stop itineraries through a Gulf hub are a common alternative: Emirates via Dubai (DXB), Qatar Airways via Doha (DOH), or Etihad via Abu Dhabi (AUH). Total travel time is typically 18–24 hours. Compare total travel time, not just the ticket price—a cheaper connecting flight that adds 10 hours may not be worth it in an emergency.",
      ],
    },
    {
      id: "one-way-vs-round-trip",
      heading: "One-way vs round trip",
      paragraphs: [
        "One-way tickets suit travelers who don't know their return date—common in family emergencies. You avoid change fees if you need to stay longer than expected.",
        "Important for e-Visa holders: the Government of India e-Visa portal states that international travelers 'should have return ticket or onward journey ticket.' If you're traveling on an e-Visa without a return ticket, verify with the airline and immigration before departure. OCI cardholders are not on an e-Visa, so this rule does not apply to them.",
      ],
    },
    {
      id: "bereavement-fares",
      heading: "Bereavement and compassionate fares",
      paragraphs: [
        "Some US domestic airlines offer bereavement fares (typically 5–10% off, plus waived change fees) for travelers whose immediate family member has died or is critically ill. However, most international carriers—including those flying to India—do not publicly list a bereavement fare.",
        "We could not confirm a current bereavement or compassionate fare on the official pages of Air India, United, American, Delta, Emirates, Qatar Airways or Etihad when we checked on December 5, 2026, so we don't list one here. If you are traveling because a family member is seriously ill or has died, ask the airline directly whether it offers any compassionate fare or flexibility, and compare that with the best regular fare. A FaresDream agent can do that comparison with you.",
      ],
    },
    {
      id: "visa-documents",
      heading: "Visa and documents for an urgent trip to India",
      paragraphs: [
        "US citizens must have a valid US passport and either a valid Indian visa or an OCI card to enter AND exit India, according to the US State Department. India may deny entry without the correct visa, and visa rules can change with little warning.",
        "For tourist stays under 60 days, the e-Tourist visa is the standard route—but you must apply at least 4 days before arrival on the official Government of India e-Visa portal (indianvisaonline.gov.in). Use only official sites; fake visa sites exist.",
        "If your travel is sooner than 4 days away, or for purposes other than tourism, contact the Embassy of India in Washington, DC, or your Consulate General of India (Atlanta, Chicago, Houston, New York, or San Francisco). VFS Global is appointed by the Government of India to process visa applications.",
        "Keep copies of your passport and visa on your phone. Register with the State Department's STEP program for alerts while abroad.",
      ],
    },
    {
      id: "booking-tips",
      heading: "Booking tips for last-minute India flights",
      paragraphs: [
        "Call a travel agent: for urgent, complex itineraries, a phone call can be faster than clicking through search results. FaresDream agents are available 24/7 at +1-888-596-7882.",
        "Be flexible on airports: if DEL is sold out, try BOM or vice versa. Domestic India flights (IndiGo, Air India Express) connect to other cities.",
        "Check carry-on only: if you can travel light, more fare classes open up and boarding is faster.",
        "Read the fare rules: last-minute fares are often non-refundable. If there's any chance your plans could change, consider a flexible ticket or travel insurance.",
      ],
    },
    {
      id: "what-we-cant-help-with",
      heading: "What we can't help with",
      paragraphs: [
        "FaresDream is a travel agency, not a visa service or legal office. We can search for flights and book them on your behalf, but we can't issue visas, verify your eligibility, or give you a bereavement discount that the airline doesn't offer. For medical or legal questions, contact the right official body.",
        "For business class on a long trip, see our business class options. Planning a visit after the urgent trip? Our Delhi and Mumbai pages have more on those cities.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can I get an emergency visa for India?",
      a: "The quickest standard route is India's e-Visa, which must be applied for at least 4 days before arrival on the Government of India e-Visa portal. If you need to arrive sooner, contact the Embassy of India in Washington, DC, or your Consulate General of India, before booking a non-refundable ticket.",
    },
    {
      q: "Are there bereavement fares to India?",
      a: "We could not confirm a current bereavement fare on the airlines' official pages when we checked on December 5, 2026. Ask the airline directly whether it offers a compassionate fare or flexibility, and compare that with the best regular fare.",
    },
    {
      q: "Should I book a one-way ticket to India in an emergency?",
      a: "One-way suits travelers who don't know their return date. The Government of India e-Visa portal says travelers should have a return or onward ticket, so e-Visa holders should check this first. OCI cardholders are not on an e-Visa.",
    },
    {
      q: "What is the fastest way to get to India from the USA?",
      a: "A nonstop flight from a US gateway to Delhi or Mumbai is usually fastest. If no nonstop fits your dates, a one-stop itinerary through a Gulf hub such as Dubai, Doha or Abu Dhabi is a common alternative; compare total travel time, not just the price.",
    },
  ],
  sources: [
    {
      label: "US State Dept Travel Advisory – India (Level 2)",
      url: "https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories/india-travel-advisory.html",
      checked: "2026-12-05",
    },
    {
      label: "US State Dept Country Information – India",
      url: "https://travel.state.gov/content/travel/en/international-travel/International-Travel-Country-Information-Pages/India.html",
      checked: "2026-12-05",
    },
    {
      label: "Government of India e-Visa Portal",
      url: "https://indianvisaonline.gov.in/evisa/",
      checked: "2026-12-05",
    },
  ],
  related: [
    { label: "Cheapest time to fly to India", href: "/guides/cheapest-time-to-fly-to-india-from-usa" },
    { label: "Cheap flights to Delhi", href: "/destinations/delhi" },
    { label: "Cheap flights to Mumbai", href: "/destinations/mumbai" },
    { label: "Air India", href: "/airlines/air-india" },
    { label: "United Airlines", href: "/airlines/united-airlines" },
  ],
};

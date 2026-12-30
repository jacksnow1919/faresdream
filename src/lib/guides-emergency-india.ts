/**
 * /guides/last-minute-emergency-flights-to-india-from-usa
 *
 * Emergency/last-minute travel guide for India from USA.
 * Fare-free approach (no API data yet); focuses on visa, documents, and booking process.
 * QA passed Dec 5, 2026. Approved by Viney Dec 23, 2026.
 * Fixed Dec 24, 2026: nonstop airports, Delta bereavement, VFS emergency visa, links.
 */
import type { Guide } from "@/lib/guides";

export const emergencyIndiaGuide: Guide = {
  slug: "last-minute-emergency-flights-to-india-from-usa",
  searchTo: "DEL",
  region: "International",
  photo: "https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg?auto=compress&cs=tinysrgb&w=1600&h=640&fit=crop",
  photoAlt: "The Taj Mahal in Agra, India",
  title: "Last-Minute & Emergency Flights to India from the USA",
  metaTitle: "Last-Minute & Emergency Flights to India from USA | FaresDream",
  description: "How to get to India fast from the USA: nonstop gateways, one-way vs round trip, emergency visas, bereavement policies and getting help booking by phone.",
  published: "2026-12-05",
  updated: "2026-12-24",
  author: "FaresDream Travel Desk",
  sources: [
    {
      label: "US State Dept Travel Advisory - India (Level 2)",
      url: "https://travel.state.gov/content/travel/en/traveladvisories/traveladvisories/india-travel-advisory.html",
      checked: "2026-12-24",
    },
    {
      label: "US State Dept Country Information - India",
      url: "https://travel.state.gov/content/travel/en/international-travel/International-Travel-Country-Information-Pages/India.html",
      checked: "2026-12-24",
    },
    {
      label: "Government of India e-Visa Portal",
      url: "https://indianvisaonline.gov.in/evisa/",
      checked: "2026-12-24",
    },
    {
      label: "Delta Air Lines Bereavement Policy",
      url: "https://www.delta.com/us/en/special-circumstances/bereavement",
      checked: "2026-12-24",
    },
    {
      label: "VFS Global - India Visa Services",
      url: "https://www.vfsglobal.com/en/individuals/index.html",
      checked: "2026-12-24",
    },
  ],
  answer:
    "If you need to fly to India urgently: first check your passport and visa status (US citizens need a valid passport plus an Indian visa or OCI card), then search for the next available flight. Nonstop flights to Delhi leave from New York (JFK) and Newark (EWR). From Chicago, Los Angeles and San Francisco, plan on at least one stop.",
  keyFacts: [
    "US citizens need a valid passport + Indian visa or OCI card to enter AND exit India",
    "e-Visa must be applied for at least 4 days before arrival",
    "Nonstop flights to India leave from New York (JFK) and Newark (EWR)",
    "From Chicago, Los Angeles and San Francisco, plan on at least one stop",
    "One-stop alternatives: Emirates via Dubai, Qatar via Doha, Etihad via Abu Dhabi",
    "One-way tickets work well when return date is unknown",
    "Delta offers bereavement fares on eligible international routes",
  ],
  sections: [
    {
      id: "first-24-hours",
      heading: "First 24 hours: what to sort before you book",
      paragraphs: [
        "Before you pay for a ticket, confirm you can actually board the flight and enter India. Missing a document means missing the flight or being denied entry on arrival.",
      ],
      bullets: [
        "Check your US passport expiry: India requires at least 6 months validity at time of visa application.",
        "Check your visa or OCI card: US citizens must have a valid Indian visa OR an Overseas Citizen of India (OCI) card to enter AND exit India, according to the US State Department.",
        "No valid visa? Apply for an e-Visa on the Government of India e-Visa portal, but the application must be submitted at least 4 days before arrival.",
        "Need to arrive in less than 4 days? Contact the Embassy of India in Washington, DC, or your nearest Consulate General of India before booking a non-refundable ticket.",
        "Emergency US passport: if your passport is expired or missing, contact the State Department's emergency passport line.",
        "Once documents are sorted, search for the next available flight.",
      ],
    },
    {
      id: "emergency-visa",
      heading: "Emergency visa for death or critical illness",
      paragraphs: [
        "If a close relative in India has died or is critically ill, ask VFS Global about an emergency Entry Visa. This service is available to US passport holders of Indian origin and their family members.",
        "You will need proof such as a hospital letter or death certificate. Contact VFS Global or your nearest Indian consulate before you buy a non-refundable ticket to confirm eligibility and processing time.",
        "Standard e-Visa processing requires at least 4 days. The emergency Entry Visa may be faster, but availability depends on your situation and documentation.",
      ],
    },
    {
      id: "fastest-routes",
      heading: "Fastest routes: nonstop vs one-stop",
      paragraphs: [
        "Nonstop flights to India leave from New York (JFK) and Newark (EWR). Flight times run 14 to 17 hours depending on the route.",
        "From Chicago, Los Angeles and San Francisco, plan on at least one stop. One-stop itineraries through a Gulf hub are common: Emirates via Dubai (DXB), Qatar Airways via Doha (DOH), or Etihad via Abu Dhabi (AUH). Total travel time is typically 18 to 24 hours.",
        "Compare total travel time, not just the ticket price. A cheaper connecting flight that adds 10 hours may not be worth it in an emergency.",
      ],
    },
    {
      id: "one-way-vs-round-trip",
      heading: "One-way vs round trip",
      paragraphs: [
        "One-way tickets suit travelers who do not know their return date, which is common in family emergencies. You avoid change fees if you need to stay longer than expected.",
        "Important for e-Visa holders: the Government of India e-Visa portal states that international travelers should have a return ticket or onward journey ticket. If you are traveling on an e-Visa without a return ticket, verify with the airline and immigration before departure. OCI cardholders are not on an e-Visa, so this rule does not apply to them.",
      ],
    },
    {
      id: "bereavement-fares",
      heading: "Bereavement and compassionate fares",
      paragraphs: [
        "Delta Air Lines offers bereavement fares for travelers whose immediate family member has died or is critically ill. According to Delta's official bereavement policy page, international trips can qualify. Contact Delta directly to confirm whether your India itinerary is eligible and what documentation you need.",
        "United, American, Air India, Emirates, Qatar Airways and Etihad do not publicly list a bereavement fare on their websites as of December 24, 2026. However, policies change, so ask the airline directly whether it offers any compassionate fare or flexibility.",
        "A FaresDream agent can check bereavement options and compare them with the best regular fare. Call +1-888-596-7882.",
      ],
    },
    {
      id: "visa-documents",
      heading: "Visa and documents for an urgent trip to India",
      paragraphs: [
        "US citizens must have a valid US passport and either a valid Indian visa or an OCI card to enter AND exit India, according to the US State Department. India may deny entry without the correct visa, and visa rules can change with little warning.",
        "For tourist stays under 60 days, the e-Tourist visa is the standard route, but you must apply at least 4 days before arrival on the official Government of India e-Visa portal (indianvisaonline.gov.in). Use only official sites; fake visa sites exist.",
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
        "Check carry-on only fares: if you can travel light, you may find additional inventory.",
        "Read the fare rules: last-minute fares are often non-refundable. If there is any chance your plans could change, consider a flexible ticket or travel insurance.",
      ],
    },
    {
      id: "what-we-cant-help-with",
      heading: "What we cannot help with",
      paragraphs: [
        "FaresDream is a travel agency, not a visa service or legal office. We can search for flights and book them on your behalf, but we cannot issue visas, verify your eligibility, or give you a bereavement discount that the airline does not offer. For medical or legal questions, contact the right official body.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can I get an emergency visa for India?",
      a: "If a close relative in India has died or is critically ill, ask VFS Global about an emergency Entry Visa. This is available to US passport holders of Indian origin and their family members. You will need proof such as a hospital letter or death certificate. Contact VFS Global before booking a non-refundable ticket.",
    },
    {
      q: "Are there bereavement fares to India?",
      a: "Delta Air Lines offers bereavement fares on eligible international routes, including trips to India. Contact Delta directly to confirm eligibility. Other major airlines do not publicly list bereavement fares, but ask the airline directly as policies may change.",
    },
    {
      q: "Should I book a one-way ticket to India in an emergency?",
      a: "One-way suits travelers who do not know their return date. The Government of India e-Visa portal says travelers should have a return or onward ticket, so e-Visa holders should check this first. OCI cardholders are not on an e-Visa.",
    },
    {
      q: "What is the fastest way to get to India from the USA?",
      a: "Nonstop flights to Delhi leave from New York (JFK) and Newark (EWR). From Chicago, Los Angeles and San Francisco, plan on at least one stop through a Gulf hub such as Dubai, Doha or Abu Dhabi.",
    },
  ],
  related: [
    { label: "Cheapest time to fly to India", href: "/guides/cheapest-time-to-fly-to-india-from-usa" },
    { label: "Business class flights to India", href: "/guides/business-class-flights-to-india-from-usa" },
    { label: "Bereavement flights guide", href: "/guides/bereavement-flights" },
    { label: "Cheap flights to Delhi", href: "/destinations/delhi" },
    { label: "Cheap flights to Mumbai", href: "/destinations/mumbai" },
    { label: "Air India", href: "/airlines/air-india" },
    { label: "United Airlines", href: "/airlines/united-airlines" },
    { label: "Delta Air Lines", href: "/airlines/delta-air-lines" },
  ],
};

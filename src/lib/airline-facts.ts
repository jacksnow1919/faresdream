/**
 * Checked facts for /airlines/$slug pages: hubs, US airports, baggage by fare.
 * Sources are listed per airline (official airline pages first, then route news / Wikipedia).
 * Airline networks and baggage rules change: re-check every 3 months and update `checked`.
 */
export type BaggageRow = { fare: string; checked: string; cabin: string };
export type AirlineFacts = {
  checked: string;
  hub: string;
  alliance: string;
  /** One-sentence answer shown at the top of the page. */
  summary: string;
  usAirports: { code: string; city: string; note?: string }[];
  usNote: string;
  baggage: BaggageRow[];
  baggageNote: string;
  tips: { title: string; text: string }[];
  /** Related destination pages on this site. */
  destinations: string[];
  extraFaqs: { q: string; a: string }[];
  sources: { label: string; url: string }[];
};

export const airlineFacts: Record<string, AirlineFacts> = {
  emirates: {
    checked: "2026-11-26",
    hub: "Dubai International (DXB)",
    alliance: "No alliance (codeshare partner of United)",
    summary:
      "Emirates flies from 12 US airports to its Dubai hub, then on to India, the Middle East, Africa and Asia. On US routes most Economy fares include 2 checked bags of 23 kg; the cheapest Economy Special fare includes 1, and Business includes 2 bags of 32 kg.",
    usAirports: [
      { code: "BOS", city: "Boston" },
      { code: "ORD", city: "Chicago" },
      { code: "DFW", city: "Dallas" },
      { code: "IAH", city: "Houston" },
      { code: "LAX", city: "Los Angeles" },
      { code: "MIA", city: "Miami" },
      { code: "JFK", city: "New York" },
      { code: "EWR", city: "Newark", note: "via Athens" },
      { code: "MCO", city: "Orlando" },
      { code: "SFO", city: "San Francisco" },
      { code: "SEA", city: "Seattle" },
      { code: "IAD", city: "Washington, DC" },
    ],
    usNote:
      "Nonstop to Dubai unless noted. Newark is served via Athens. Emirates' president has named Denver, Detroit and Philadelphia as possible future routes, but none was confirmed when we checked.",
    baggage: [
      { fare: "Economy Special", checked: "1 bag, 23 kg", cabin: "1 bag, 7 kg" },
      { fare: "Economy Saver / Flex / Flex Plus", checked: "2 bags, 23 kg each", cabin: "1 bag, 7 kg" },
      { fare: "Premium Economy", checked: "2 bags, 23 kg each", cabin: "1 bag, 10 kg" },
      { fare: "Business and First", checked: "2 bags, 32 kg each", cabin: "1 bag 7 kg + 1 briefcase 7 kg" },
    ],
    baggageNote:
      "Allowances for flights to or from the US (piece concept). On the US–Europe legs, such as Newark–Athens, Economy Special and Saver include only 1 bag of 23 kg.",
    tips: [
      {
        title: "Long layover in Dubai",
        text: "Dubai Connect can include a hotel, meals and a transit visa on eligible long connections. Check the conditions on Emirates' Dubai Connect page before you book.",
      },
      {
        title: "Check the fare, not just the price",
        text: "The cheapest Economy Special fare includes 1 checked bag instead of 2. If you travel with two bags, compare it with Saver before you pay.",
      },
    ],
    destinations: ["dubai", "mumbai", "delhi"],
    extraFaqs: [
      {
        q: "Which US cities does Emirates fly from?",
        a: "Boston, Chicago, Dallas, Houston, Los Angeles, Miami, New York JFK, Newark (via Athens), Orlando, San Francisco, Seattle and Washington Dulles, based on route sources we checked on Nov 26, 2026.",
      },
      {
        q: "How many bags can I check on Emirates from the US?",
        a: "Economy Saver, Flex and Flex Plus include 2 bags of 23 kg each, Economy Special includes 1 bag of 23 kg, and Business and First include 2 bags of 32 kg each, according to Emirates' US baggage page.",
      },
    ],
    sources: [
      { label: "Emirates: checked baggage (US)", url: "https://www.emirates.com/us/english/before-you-fly/baggage/checked-baggage/" },
      { label: "Emirates: cabin baggage", url: "https://www.emirates.com/us/english/before-you-fly/baggage/cabin-baggage-rules/" },
      { label: "Emirates: Dubai Connect", url: "https://www.emirates.com/us/english/before-you-fly/dubai-international-airport/dubai-connect/" },
      { label: "Wikipedia: Emirates destinations", url: "https://en.wikipedia.org/wiki/List_of_Emirates_destinations" },
    ],
  },
  "qatar-airways": {
    checked: "2026-11-26",
    hub: "Hamad International, Doha (DOH)",
    alliance: "oneworld",
    summary:
      "Qatar Airways flies nonstop from 12 US airports to Doha, about 93 flights a week in mid-2026, with connections to India, the Middle East, Africa and Asia. On US routes Economy Classic and higher include 2 checked bags of 23 kg; Economy Lite includes 1, and Business includes 2 bags of 32 kg.",
    usAirports: [
      { code: "ATL", city: "Atlanta", note: "4 a week" },
      { code: "BOS", city: "Boston", note: "4 a week" },
      { code: "ORD", city: "Chicago", note: "daily" },
      { code: "DFW", city: "Dallas", note: "twice daily" },
      { code: "IAH", city: "Houston", note: "daily" },
      { code: "LAX", city: "Los Angeles", note: "4 a week" },
      { code: "MIA", city: "Miami", note: "daily" },
      { code: "JFK", city: "New York", note: "18 a week" },
      { code: "PHL", city: "Philadelphia", note: "daily from Aug 2026" },
      { code: "SFO", city: "San Francisco", note: "4 a week" },
      { code: "SEA", city: "Seattle", note: "daily" },
      { code: "IAD", city: "Washington, DC", note: "10 a week" },
    ],
    usNote:
      "Weekly frequencies as reported in mid-2026; they change by season. Newark and Pittsburgh are no longer served.",
    baggage: [
      { fare: "Economy Lite", checked: "1 bag, 23 kg", cabin: "1 bag, 7 kg" },
      { fare: "Economy Classic / Convenience / Comfort", checked: "2 bags, 23 kg each", cabin: "1 bag, 7 kg" },
      { fare: "Business and First", checked: "2 bags, 32 kg each", cabin: "2 bags, 15 kg in total" },
    ],
    baggageNote: "Allowances for flights to or from the Americas. Each checked bag can be up to 158 cm (length + width + height).",
    tips: [
      {
        title: "Doha stopover",
        text: "Qatar Airways sells stopover hotel packages in Doha, from USD 14 per person per night when we checked, for transits of 12 to 96 hours.",
      },
      {
        title: "Qsuite",
        text: "Qsuite business class (seats with a closing door) is on many US routes, but not every aircraft. Check the seat map for your flight before you book.",
      },
    ],
    destinations: ["mumbai", "delhi", "dubai"],
    extraFaqs: [
      {
        q: "Which US cities does Qatar Airways fly from?",
        a: "Atlanta, Boston, Chicago, Dallas, Houston, Los Angeles, Miami, New York JFK, Philadelphia, San Francisco, Seattle and Washington Dulles, all nonstop to Doha, based on route reports from mid-2026.",
      },
      {
        q: "How many bags can I check on Qatar Airways from the US?",
        a: "Economy Classic, Convenience and Comfort include 2 bags of 23 kg each, Economy Lite includes 1 bag of 23 kg, and Business and First include 2 bags of 32 kg each, according to Qatar Airways' baggage page.",
      },
    ],
    sources: [
      { label: "Qatar Airways: baggage allowance", url: "https://www.qatarairways.com/en-us/baggage/allowance.html" },
      { label: "Qatar Airways: Qatar Stopover", url: "https://www.qatarairways.com/en/offers/qatar-stopover.html" },
      { label: "Simple Flying: Qatar Airways US network (Jun 2026)", url: "https://simpleflying.com/massive-expansion-qatar-airways-adds-new-12th-us-route/" },
    ],
  },
  lufthansa: {
    checked: "2026-11-26",
    hub: "Frankfurt (FRA) and Munich (MUC)",
    alliance: "Star Alliance",
    summary:
      "Lufthansa flies from about 19 US airports to Frankfurt and Munich (some only in summer), with connections across Europe, India and the Middle East. On long-haul flights the Economy Light fare includes no checked bag; Economy includes 1 bag of 23 kg and Business 2 bags of 32 kg.",
    usAirports: [
      { code: "ATL", city: "Atlanta" },
      { code: "AUS", city: "Austin" },
      { code: "BOS", city: "Boston" },
      { code: "CLT", city: "Charlotte" },
      { code: "ORD", city: "Chicago" },
      { code: "DFW", city: "Dallas" },
      { code: "DEN", city: "Denver" },
      { code: "DTW", city: "Detroit" },
      { code: "IAH", city: "Houston" },
      { code: "LAX", city: "Los Angeles" },
      { code: "MIA", city: "Miami" },
      { code: "JFK", city: "New York" },
      { code: "EWR", city: "Newark" },
      { code: "RDU", city: "Raleigh-Durham" },
      { code: "SAN", city: "San Diego" },
      { code: "SFO", city: "San Francisco" },
      { code: "SEA", city: "Seattle" },
      { code: "STL", city: "St. Louis", note: "summer only" },
      { code: "IAD", city: "Washington, DC" },
    ],
    usNote:
      "Lufthansa's own flights only (not SWISS, Austrian or other group airlines). Some routes are seasonal; check your dates.",
    baggage: [
      { fare: "Economy Light", checked: "No free checked bag", cabin: "1 personal item + 1 bag, 8 kg" },
      { fare: "Economy", checked: "1 bag, 23 kg", cabin: "1 personal item + 1 bag, 8 kg" },
      { fare: "Premium Economy", checked: "2 bags, 23 kg each (Light: 1)", cabin: "1 personal item + 1 bag, 8 kg" },
      { fare: "Business", checked: "2 bags, 32 kg each (Light: 1)", cabin: "1 personal item + 2 bags, 8 kg each" },
      { fare: "First", checked: "3 bags, 32 kg each", cabin: "1 personal item + 2 bags, 8 kg each" },
    ],
    baggageNote: "Long-haul allowances from Lufthansa's baggage page. Status in Miles & More or Star Alliance can add bags.",
    tips: [
      {
        title: "Economy Light has no checked bag",
        text: "Lufthansa's cheapest long-haul fare does not include a checked bag. Add the cost of a bag before comparing it with other airlines.",
      },
      {
        title: "New Allegris cabins",
        text: "Lufthansa's new Allegris seats are on some A350s from Munich and 787s from Frankfurt, including some Chicago, New York, Newark, San Diego, Austin and Los Angeles flights. Look for \"Allegris\" when you choose a flight; many business seats cost extra to select.",
      },
    ],
    destinations: ["london", "paris", "rome", "istanbul", "delhi", "mumbai"],
    extraFaqs: [
      {
        q: "Does Lufthansa Economy include a checked bag from the US?",
        a: "Economy does (1 bag of 23 kg), but the Economy Light fare does not include any free checked bag on long-haul flights, according to Lufthansa's baggage page.",
      },
      {
        q: "Which US cities does Lufthansa fly from?",
        a: "About 19 US airports, including Atlanta, Boston, Chicago, Dallas, Denver, Houston, Los Angeles, Miami, New York, Newark, San Francisco, Seattle and Washington, with St. Louis in summer only.",
      },
    ],
    sources: [
      { label: "Lufthansa: free baggage allowance", url: "https://www.lufthansa.com/us/en/prepare-for-your-trip/baggage/free-baggage" },
      { label: "Wikipedia: Lufthansa destinations", url: "https://en.wikipedia.org/wiki/List_of_Lufthansa_destinations" },
      { label: "One Mile at a Time: Lufthansa Allegris routes", url: "https://onemileatatime.com/guides/lufthansa-allegris-routes/" },
    ],
  },
  "turkish-airlines": {
    checked: "2026-11-26",
    hub: "Istanbul Airport (IST)",
    alliance: "Star Alliance",
    summary:
      "Turkish Airlines flies nonstop from 14 US airports to Istanbul, about 10 hours from the East Coast and 13 to 14 hours from the West Coast, with one of the widest onward networks to Europe, the Middle East, Africa and Asia. Business includes 2 bags of 32 kg and 2 cabin bags.",
    usAirports: [
      { code: "ATL", city: "Atlanta" },
      { code: "BOS", city: "Boston" },
      { code: "ORD", city: "Chicago" },
      { code: "DFW", city: "Dallas" },
      { code: "DEN", city: "Denver" },
      { code: "DTW", city: "Detroit" },
      { code: "IAH", city: "Houston" },
      { code: "LAX", city: "Los Angeles" },
      { code: "MIA", city: "Miami" },
      { code: "JFK", city: "New York" },
      { code: "EWR", city: "Newark" },
      { code: "SFO", city: "San Francisco" },
      { code: "SEA", city: "Seattle" },
      { code: "IAD", city: "Washington, DC" },
    ],
    usNote: "All nonstop to Istanbul. Frequencies vary by season.",
    baggage: [
      { fare: "Economy", checked: "Bags up to 23 kg each; number depends on fare", cabin: "1 bag 8 kg + 1 personal item 4 kg" },
      { fare: "Business", checked: "Bags up to 32 kg each", cabin: "2 bags 8 kg each + 1 personal item 4 kg" },
    ],
    baggageNote:
      "Turkish Airlines' baggage page lists the weight per bag; the number of bags depends on your fare. Check \"baggage\" on the fare you choose before paying. Star Alliance Gold members get an extra bag.",
    tips: [
      {
        title: "Free Istanbul tour on a long layover",
        text: "Touristanbul is a free guided city tour for international connecting passengers with a layover of 6 to 24 hours in Istanbul.",
      },
      {
        title: "Time difference",
        text: "Turkey is on UTC+3 all year: 7 hours ahead of New York in summer and 8 hours in winter.",
      },
    ],
    destinations: ["istanbul", "lagos", "accra", "london", "rome", "delhi"],
    extraFaqs: [
      {
        q: "Which US cities does Turkish Airlines fly from?",
        a: "Atlanta, Boston, Chicago, Dallas, Denver, Detroit, Houston, Los Angeles, Miami, New York JFK, Newark, San Francisco, Seattle and Washington Dulles, all nonstop to Istanbul.",
      },
      {
        q: "What is Touristanbul?",
        a: "A free guided city tour run by Turkish Airlines for international connecting passengers with a 6 to 24 hour layover in Istanbul.",
      },
    ],
    sources: [
      { label: "Turkish Airlines: checked baggage", url: "https://www.turkishairlines.com/en-us/any-questions/checked-baggage/" },
      { label: "Turkish Airlines: Touristanbul", url: "https://www.turkishairlines.com/en-us/flights/fly-different/touristanbul/" },
      { label: "Wikipedia: Turkish Airlines destinations", url: "https://en.wikipedia.org/wiki/List_of_Turkish_Airlines_destinations" },
    ],
  },
  "singapore-airlines": {
    checked: "2026-11-26",
    hub: "Singapore Changi (SIN)",
    alliance: "Star Alliance",
    summary:
      "Singapore Airlines flies nonstop from 5 US airports to Singapore: New York JFK, Newark, Los Angeles, San Francisco and Seattle. The New York and Newark nonstops (about 19 hours) have no Economy cabin, only Premium Economy and Business. On US routes Economy includes 2 bags of 23 kg and Business 2 bags of 32 kg.",
    usAirports: [
      { code: "JFK", city: "New York", note: "daily, about 19h 15m, no Economy" },
      { code: "EWR", city: "Newark", note: "daily, about 19h 10m, no Economy" },
      { code: "LAX", city: "Los Angeles", note: "about 17h 50m" },
      { code: "SFO", city: "San Francisco", note: "twice daily, about 17h 30m" },
      { code: "SEA", city: "Seattle", note: "about 17h" },
    ],
    usNote:
      "Flight times are the longest scheduled times, US to Singapore. Singapore Airlines also flies one-stop from New York via Frankfurt and from Los Angeles via Tokyo.",
    baggage: [
      { fare: "Economy and Premium Economy", checked: "2 bags, 23 kg each", cabin: "1 bag, 7 kg" },
      { fare: "Business and First / Suites", checked: "2 bags, 32 kg each", cabin: "2 bags, 7 kg each" },
    ],
    baggageNote: "Allowances for flights to or from the USA and Canada. Each checked bag can be up to 158 cm (length + width + height).",
    tips: [
      {
        title: "No Economy on the New York nonstops",
        text: "The A350-900ULR used from JFK and Newark has 161 seats: 67 Business and 94 Premium Economy. For Economy, fly via Frankfurt or from the West Coast.",
      },
      {
        title: "West Coast is cheaper",
        text: "In recent fare data, typical round trips to Singapore were about $840–$920 from San Francisco and Los Angeles versus about $1,250 from New York. See our Singapore page for the month-by-month fares.",
      },
    ],
    destinations: ["singapore", "tokyo", "manila", "ho-chi-minh-city"],
    extraFaqs: [
      {
        q: "Does Singapore Airlines have Economy on the New York to Singapore nonstop?",
        a: "No. The nonstop JFK and Newark flights use the A350-900ULR, which has only Business and Premium Economy seats. Economy travellers can fly one-stop via Frankfurt or nonstop from Los Angeles, San Francisco or Seattle.",
      },
      {
        q: "Which US cities does Singapore Airlines fly nonstop from?",
        a: "New York JFK, Newark, Los Angeles, San Francisco and Seattle.",
      },
    ],
    sources: [
      { label: "Singapore Airlines: checked baggage (US)", url: "https://www.singaporeair.com/en_UK/us/travel-info/baggage/checked-baggage/" },
      { label: "Singapore Airlines: cabin baggage", url: "https://www.singaporeair.com/en_UK/us/travel-info/baggage/cabin-baggage/" },
      { label: "Simple Flying: Singapore Airlines ultra-long-haul routes (Feb 2026)", url: "https://simpleflying.com/up-to-19-hour-nonstop-flights-singapore-airlines-10-new-ultra-long-routes-in-2026/" },
    ],
  },
  "air-india": {
    checked: "2026-11-27",
    hub: "Delhi Indira Gandhi International (DEL)",
    alliance: "Star Alliance",
    summary:
      "Air India flies nonstop from New York JFK, Newark and San Francisco to Delhi and Mumbai. On US routes Economy Classic and Flex fares include 2 checked bags of 23 kg, Economy Value includes 1, and Business includes 2 bags of 32 kg.",
    usAirports: [
      { code: "JFK", city: "New York", note: "Delhi daily (A350-900), Mumbai daily (777-300ER)" },
      { code: "EWR", city: "Newark", note: "Mumbai 3 a week; Delhi seasonal" },
      { code: "SFO", city: "San Francisco", note: "Delhi; SFO–Delhi makes a stop" },
    ],
    usNote:
      "Schedules as reported in November 2026. Chicago has been suspended since June 2026, Washington Dulles ended in September 2025, and Mumbai/Bengaluru–San Francisco ended in March 2026. Newark–Delhi was due to return in January 2027 in one report, so check before you book.",
    baggage: [
      { fare: "Economy Value", checked: "1 bag, 23 kg", cabin: "1 bag, 7 kg" },
      { fare: "Economy Classic / Flex", checked: "2 bags, 23 kg each", cabin: "1 bag, 7 kg" },
      { fare: "Premium Economy", checked: "2 bags, 23 kg each", cabin: "1 bag, 7 kg" },
      { fare: "Business and First", checked: "2 bags, 32 kg each", cabin: "Check your fare rules" },
    ],
    baggageNote:
      "Flights to and from the USA and Canada use the piece concept (a number of bags, each with a weight limit). Allowances can differ by fare, so check your fare rules before you pay.",
    tips: [
      {
        title: "Check each direction",
        text: "A route can be nonstop one way and not the other. In November 2026, Delhi–San Francisco was nonstop but San Francisco–Delhi stopped on the way, so look at the flight time on both legs.",
      },
      {
        title: "Connecting in Delhi",
        text: "On one ticket with bags checked through, an international-to-international connection at Delhi Terminal 3 doesn't need an Indian visa. Connecting to a domestic flight does.",
      },
    ],
    destinations: ["delhi", "mumbai"],
    extraFaqs: [
      {
        q: "Which US cities does Air India fly nonstop from?",
        a: "New York JFK, Newark and San Francisco, based on schedules we checked on Nov 27, 2026. Chicago and Washington Dulles flights are suspended or ended.",
      },
      {
        q: "Does Air India fly nonstop from New York to Delhi?",
        a: "Yes. Air India flies Delhi–New York JFK daily on an A350-900, and it was nonstop in both directions in November 2026. It also flies Mumbai–New York JFK daily.",
      },
      {
        q: "How many bags can I check on Air India from the US?",
        a: "Economy Classic and Flex include 2 bags of 23 kg each, Economy Value includes 1 bag of 23 kg, and Business includes 2 bags of 32 kg each on US routes.",
      },
      {
        q: "Can I use United miles on Air India?",
        a: "Yes. Air India is a Star Alliance member, so you can earn and redeem United MileagePlus miles on its flights.",
      },
    ],
    sources: [],
  },
  "british-airways": {
    checked: "2026-11-27",
    hub: "London Heathrow (LHR)",
    alliance: "oneworld",
    summary:
      "British Airways flies nonstop to London from 27 US airports, mostly to Heathrow. On transatlantic routes Basic economy includes no checked bag, Standard economy includes 1 bag of 23 kg, Premium Economy includes 2, and Club (business) includes 2 bags of 32 kg.",
    usAirports: [
      { code: "ATL", city: "Atlanta" },
      { code: "AUS", city: "Austin" },
      { code: "BWI", city: "Baltimore" },
      { code: "BOS", city: "Boston" },
      { code: "ORD", city: "Chicago" },
      { code: "CVG", city: "Cincinnati" },
      { code: "DFW", city: "Dallas" },
      { code: "DEN", city: "Denver" },
      { code: "IAH", city: "Houston" },
      { code: "LAS", city: "Las Vegas" },
      { code: "LAX", city: "Los Angeles" },
      { code: "MIA", city: "Miami" },
      { code: "BNA", city: "Nashville" },
      { code: "MSY", city: "New Orleans" },
      { code: "JFK", city: "New York" },
      { code: "EWR", city: "Newark" },
      { code: "MCO", city: "Orlando" },
      { code: "PHL", city: "Philadelphia" },
      { code: "PHX", city: "Phoenix" },
      { code: "PIT", city: "Pittsburgh" },
      { code: "PDX", city: "Portland" },
      { code: "STL", city: "St. Louis", note: "seasonal" },
      { code: "SAN", city: "San Diego" },
      { code: "SFO", city: "San Francisco" },
      { code: "SEA", city: "Seattle" },
      { code: "TPA", city: "Tampa" },
      { code: "IAD", city: "Washington, DC" },
    ],
    usNote:
      "Destinations listed as of autumn 2026; some are seasonal and frequencies change. St. Louis launched in April 2026 and Tampa moved from Gatwick to Heathrow in October 2026.",
    baggage: [
      { fare: "Economy Basic", checked: "None included", cabin: "1 bag + 1 handbag" },
      { fare: "Economy Standard", checked: "1 bag, 23 kg", cabin: "1 bag + 1 handbag" },
      { fare: "Premium Economy", checked: "2 bags, 23 kg each", cabin: "1 bag + 1 handbag" },
      { fare: "Club (business)", checked: "2 bags, 32 kg each", cabin: "1 bag + 1 handbag" },
      { fare: "First", checked: "3 bags, 32 kg each", cabin: "1 bag + 1 handbag" },
    ],
    baggageNote:
      "Cabin bag up to 56 x 45 x 25 cm and handbag up to 40 x 30 x 15 cm on every fare. No checked bag can weigh more than 32 kg.",
    tips: [
      {
        title: "Basic fares have no checked bag",
        text: "If you're checking a bag, compare a Standard fare with Basic plus a paid bag. Adding a bag online before you fly is usually cheaper than paying at the airport.",
      },
      {
        title: "Heathrow connections and the UK ETA",
        text: "BA's minimum connection time at Heathrow is 75 minutes. US citizens need a UK Electronic Travel Authorisation (ETA) to enter the UK; check gov.uk for the current rules if you're only connecting.",
      },
    ],
    destinations: ["london", "rome", "paris", "lagos", "accra", "delhi", "mumbai"],
    extraFaqs: [
      {
        q: "Which US cities have nonstop British Airways flights to London?",
        a: "27 US airports, including New York JFK, Newark, Boston, Chicago, Washington Dulles, Los Angeles, San Francisco, Miami, Dallas, Houston, Atlanta and Seattle, based on BA's network in autumn 2026.",
      },
      {
        q: "Does a British Airways Basic fare include a checked bag?",
        a: "No. Basic economy on transatlantic flights includes a cabin bag and a handbag only. Standard economy includes 1 checked bag of 23 kg.",
      },
      {
        q: "What is the difference between Club Suite and Club World?",
        a: "Club Suite is BA's newer business seat, with a door and direct aisle access in a 1-2-1 layout. Club World is the older seat, with more seats across and some seats facing backwards. Most BA long-haul aircraft had Club Suite by November 2026.",
      },
      {
        q: "Do I need a UK ETA to connect at Heathrow?",
        a: "US citizens need an ETA to enter the UK, which has been required since February 2026. Rules for passengers who stay airside while connecting can change, so check gov.uk before you travel.",
      },
    ],
    sources: [],
  },
  "etihad-airways": {
    checked: "2026-11-27",
    hub: "Zayed International, Abu Dhabi (AUH)",
    alliance: "No alliance (codeshare partner of American Airlines)",
    summary:
      "Etihad flies nonstop from 6 US airports to Abu Dhabi: Atlanta, Boston, Charlotte, Chicago, New York JFK and Washington Dulles. On US routes Economy (except Basic) includes 2 checked bags of 23 kg, Basic includes none, and Business includes 2 bags of 32 kg.",
    usAirports: [
      { code: "ATL", city: "Atlanta", note: "A350-1000" },
      { code: "BOS", city: "Boston", note: "787-9" },
      { code: "CLT", city: "Charlotte", note: "new in 2026, 787-9" },
      { code: "ORD", city: "Chicago", note: "787-9" },
      { code: "JFK", city: "New York", note: "twice daily, A350-1000" },
      { code: "IAD", city: "Washington, DC", note: "daily, 787-9" },
    ],
    usNote:
      "Schedules as reported in autumn 2026; frequencies change by season. Etihad doesn't currently fly to Los Angeles, Dallas or Florida.",
    baggage: [
      { fare: "Economy Basic", checked: "None included", cabin: "1 bag, 7 kg" },
      { fare: "Economy Value / Comfort / Deluxe", checked: "2 bags, 23 kg each", cabin: "1 bag, 7 kg" },
      { fare: "Business", checked: "2 bags, 32 kg each", cabin: "Check your fare rules" },
    ],
    baggageNote:
      "Allowances for flights to and from the US. Extra bags are up to 65% cheaper if you buy them online at least 30 hours before departure.",
    tips: [
      {
        title: "US preclearance",
        text: "On flights to the US you clear US immigration and customs in Abu Dhabi. Be at preclearance at least 2 hours before departure (90 minutes in Business); it closes 1 hour before.",
      },
      {
        title: "Free Abu Dhabi stopover",
        text: "Eligible return Etihad trips connecting in Abu Dhabi can include up to 2 free hotel nights. Check the terms on Etihad's stopover page before you book.",
      },
    ],
    destinations: ["mumbai", "delhi", "dubai"],
    extraFaqs: [
      {
        q: "Which US cities does Etihad fly from?",
        a: "Atlanta, Boston, Charlotte, Chicago O'Hare, New York JFK and Washington Dulles, all nonstop to Abu Dhabi, based on schedules we checked on Nov 27, 2026.",
      },
      {
        q: "Do I clear US customs in Abu Dhabi?",
        a: "Yes. Etihad flights to the US use US Customs and Border Protection preclearance at Zayed International, so you clear US immigration and customs before you board.",
      },
      {
        q: "Does Etihad Economy Basic include a checked bag?",
        a: "No. Basic includes no checked bag. Value, Comfort and Deluxe Economy fares include 2 bags of 23 kg each on US routes.",
      },
      {
        q: "Is Etihad in an airline alliance?",
        a: "No. Etihad isn't in Star Alliance, oneworld or SkyTeam, but it codeshares with partners including American Airlines.",
      },
    ],
    sources: [],
  },
  "cathay-pacific": {
    checked: "2026-11-27",
    hub: "Hong Kong International (HKG)",
    alliance: "oneworld",
    summary:
      "Cathay Pacific flies nonstop to Hong Kong from 7 US cities: Boston, Chicago, Dallas, Los Angeles, New York JFK, San Francisco and Seattle. On US routes Economy Light includes 1 checked bag of 23 kg, Economy Essential and Flex include 2, and Business includes 2 bags of 32 kg.",
    usAirports: [
      { code: "BOS", city: "Boston", note: "daily" },
      { code: "ORD", city: "Chicago" },
      { code: "DFW", city: "Dallas", note: "daily, up to 17h15m" },
      { code: "LAX", city: "Los Angeles", note: "up to 3 a day" },
      { code: "JFK", city: "New York", note: "up to 3 a day" },
      { code: "SFO", city: "San Francisco", note: "twice daily" },
      { code: "SEA", city: "Seattle", note: "seasonal; daily from Mar 2027" },
    ],
    usNote:
      "Schedules as reported in autumn 2026. At New York JFK, Cathay moves from Terminal 8 to Terminal 6 from Dec 15, 2026, so check your terminal.",
    baggage: [
      { fare: "Economy Light", checked: "1 bag, 23 kg", cabin: "1 bag, 7 kg" },
      { fare: "Economy Essential / Flex", checked: "2 bags, 23 kg each", cabin: "1 bag, 7 kg" },
      { fare: "Premium Economy", checked: "2 bags, 23 kg each", cabin: "1 bag, 7 kg" },
      { fare: "Business and First", checked: "2 bags, 32 kg each", cabin: "2 bags, 7 kg each" },
    ],
    baggageNote:
      "Flights to and from the Americas use the piece concept. Use Cathay's baggage calculator to confirm your exact allowance; prepaid extra bags are cheaper at least 24 hours before departure.",
    tips: [
      {
        title: "Check the aircraft",
        text: "The same flight number can have the new Aria Suite or the older business seat. Look at the seat map before you book if the cabin matters to you.",
      },
      {
        title: "Hong Kong entry",
        text: "US passport holders can usually visit Hong Kong visa-free for up to 90 days, so a stopover is easy to add.",
      },
    ],
    destinations: ["manila", "ho-chi-minh-city", "tokyo", "singapore", "delhi", "mumbai"],
    extraFaqs: [
      {
        q: "Which US cities does Cathay Pacific fly nonstop from?",
        a: "Boston, Chicago, Dallas, Los Angeles, New York JFK, San Francisco and Seattle, all to Hong Kong, based on schedules we checked on Nov 27, 2026. Seattle is seasonal until it goes daily in March 2027.",
      },
      {
        q: "What is Cathay Pacific's longest flight?",
        a: "Dallas–Hong Kong, at up to about 17 hours 15 minutes, launched in April 2025.",
      },
      {
        q: "Which Cathay Pacific flights have the Aria Suite?",
        a: "Selected refitted Boeing 777-300ERs, including some Los Angeles and San Francisco flights in winter 2026. Check the seat map for your flight.",
      },
      {
        q: "Is Cathay Pacific in oneworld?",
        a: "Yes. Cathay Pacific is a founding member of oneworld, so you can earn American AAdvantage and Alaska miles on its flights.",
      },
    ],
    sources: [],
  },
  "eva-air": {
    checked: "2026-11-27",
    hub: "Taiwan Taoyuan International (TPE)",
    alliance: "Star Alliance",
    summary:
      "EVA Air flies nonstop to Taipei from 8 US airports: Chicago, Dallas, Houston, Los Angeles, New York JFK, San Francisco, Seattle and Washington Dulles. On US routes most Economy fares include 2 checked bags of 23 kg, the Discount fare includes 1, and Royal Laurel business includes 2 bags of 32 kg.",
    usAirports: [
      { code: "ORD", city: "Chicago" },
      { code: "DFW", city: "Dallas", note: "since Oct 2025, 787-9" },
      { code: "IAH", city: "Houston" },
      { code: "LAX", city: "Los Angeles" },
      { code: "JFK", city: "New York" },
      { code: "SFO", city: "San Francisco" },
      { code: "SEA", city: "Seattle" },
      { code: "IAD", city: "Washington, DC", note: "since Jun 2026, 4 a week" },
    ],
    usNote:
      "EVA has 10 North American gateways in total, including Vancouver and Toronto. Frequencies change by season.",
    baggage: [
      { fare: "Economy Discount", checked: "1 bag, 23 kg", cabin: "1 bag, 7 kg" },
      { fare: "Economy Basic / Standard / Up", checked: "2 bags, 23 kg each", cabin: "1 bag, 7 kg" },
      { fare: "Premium Economy", checked: "2 bags, 23 kg each", cabin: "1 bag, 7 kg" },
      { fare: "Royal Laurel (business)", checked: "2 bags, 32 kg each", cabin: "2 bags, 7 kg each" },
    ],
    baggageNote:
      "US routes use the piece concept; each checked bag can be up to 158 cm (length + width + height). Every cabin also allows 1 personal item.",
    tips: [
      {
        title: "Free Taipei transit tour",
        text: "With a layover of 7 to 24 hours, US passport holders can join Taiwan's free half-day transit tour from Taoyuan. Book 5 to 90 days ahead.",
      },
      {
        title: "Check the fare family",
        text: "Baggage and change rules depend on the fare family (Discount, Basic, Standard or Up), not only the cabin. Discount Economy includes just 1 checked bag.",
      },
    ],
    destinations: ["ho-chi-minh-city", "manila", "tokyo", "singapore", "delhi"],
    extraFaqs: [
      {
        q: "Which US cities does EVA Air fly nonstop from?",
        a: "Chicago, Dallas, Houston, Los Angeles, New York JFK, San Francisco, Seattle and Washington Dulles, all to Taipei, based on information we checked on Nov 27, 2026.",
      },
      {
        q: "Does EVA Air have first class?",
        a: "No. Royal Laurel business class, with fully flat seats and direct aisle access, is EVA's top cabin on long-haul flights.",
      },
      {
        q: "Do US citizens need a visa for Taiwan?",
        a: "No, for visits of up to 90 days. You need a valid passport and a return or onward ticket.",
      },
      {
        q: "Is there a Hello Kitty flight from the US?",
        a: "Yes. EVA's Hello Kitty 777-300ER has flown Chicago–Taipei (BR55/56) about three times a week. There's no extra charge, but the aircraft can change.",
      },
    ],
    sources: [],
  },
  "philippine-airlines": {
    checked: "2026-11-27",
    hub: "Manila Ninoy Aquino International (MNL)",
    alliance: "Joining oneworld (expected 2027)",
    summary:
      "Philippine Airlines flies nonstop to Manila from Los Angeles, San Francisco, New York JFK, Seattle, Chicago and Honolulu, plus Guam and Saipan. On US routes every Economy fare includes 2 checked bags of 23 kg, Premium Economy includes 2 bags of 25 kg, and Business includes 2 bags of 32 kg.",
    usAirports: [
      { code: "LAX", city: "Los Angeles", note: "18 a week" },
      { code: "SFO", city: "San Francisco", note: "daily, A350-1000" },
      { code: "JFK", city: "New York", note: "5 a week from Dec 2, 2026" },
      { code: "SEA", city: "Seattle", note: "5 a week" },
      { code: "ORD", city: "Chicago", note: "3 a week, since Nov 9, 2026" },
      { code: "HNL", city: "Honolulu" },
      { code: "GUM", city: "Guam", note: "daily" },
    ],
    usNote:
      "Schedules as reported in late 2026; frequencies change by season. PAL also flies to Saipan twice a week.",
    baggage: [
      { fare: "Economy (Supersaver, Saver, Value, Flex)", checked: "2 bags, 23 kg each", cabin: "1 bag, 7 kg" },
      { fare: "Premium Economy", checked: "2 bags, 25 kg each", cabin: "1 bag, 7 kg" },
      { fare: "Business", checked: "2 bags, 32 kg each", cabin: "Check your fare rules" },
    ],
    baggageNote:
      "Allowances for US and Canada routes from PAL's baggage table. Carry-on bags can be up to 56 x 36 x 23 cm, plus one small personal item.",
    tips: [
      {
        title: "Register for eTravel",
        text: "Everyone arriving in or leaving the Philippines must register free at etravel.gov.ph within 72 hours before the flight and show the QR code.",
      },
      {
        title: "Allow time in Manila",
        text: "PAL asks international passengers to arrive at Manila airport at least 4 hours before departure. All PAL international flights use Terminal 1.",
      },
    ],
    destinations: ["manila", "tokyo", "singapore", "ho-chi-minh-city"],
    extraFaqs: [
      {
        q: "Which US cities have nonstop Philippine Airlines flights?",
        a: "Los Angeles, San Francisco, New York JFK, Seattle, Chicago and Honolulu, plus Guam and Saipan, based on schedules we checked on Nov 27, 2026. Chicago started on Nov 9, 2026.",
      },
      {
        q: "How many bags can I check on Philippine Airlines from the US?",
        a: "Every Economy fare includes 2 bags of 23 kg each, Premium Economy includes 2 bags of 25 kg each, and Business includes 2 bags of 32 kg each on US routes.",
      },
      {
        q: "Is Philippine Airlines in oneworld?",
        a: "Not yet. PAL accepted an invitation in June 2026 to join oneworld, expected in 2027. It already codeshares with American Airlines.",
      },
      {
        q: "Do I need eTravel to fly to the Philippines?",
        a: "Yes. Register free at etravel.gov.ph within 72 hours before arrival and keep the QR code ready to show.",
      },
    ],
    sources: [],
  },
  ana: {
    checked: "2026-12-18",
    hub: "Tokyo Haneda (HND) and Tokyo Narita (NRT)",
    alliance: "Star Alliance",
    summary:
      "ANA (All Nippon Airways) is Japan's largest airline, flying nonstop from 8 US cities to Tokyo with connections throughout Asia. Business Class travelers fly THE Room on most 777-300ER routes — a private suite with a closing door.",
    usAirports: [
      { code: "LAX", city: "Los Angeles", note: "3 daily to Tokyo" },
      { code: "JFK", city: "New York", note: "2 daily, Haneda only" },
      { code: "SFO", city: "San Francisco", note: "2 daily" },
      { code: "ORD", city: "Chicago", note: "2 daily" },
      { code: "HNL", city: "Honolulu", note: "2 daily + seasonal" },
      { code: "SEA", city: "Seattle", note: "1 daily" },
      { code: "IAH", city: "Houston", note: "1 daily" },
      { code: "IAD", city: "Washington Dulles", note: "1 daily" },
    ],
    usNote:
      "All US flights go to Tokyo (Haneda or Narita). Connect there for destinations throughout Japan and Asia. Most flights now use Haneda, which is 30 minutes from central Tokyo.",
    baggage: [
      { fare: "First Class", checked: "3 bags, 32 kg (70 lb) each", cabin: "2 bags, 10 kg total" },
      { fare: "Business Class", checked: "2 bags, 32 kg (70 lb) each", cabin: "2 bags, 10 kg total" },
      { fare: "Premium Economy", checked: "2 bags, 23 kg (50 lb) each", cabin: "1 bag + personal item, 10 kg total" },
      { fare: "Economy (Flex/Value)", checked: "2 bags, 23 kg (50 lb) each", cabin: "1 bag + personal item, 10 kg total" },
      { fare: "Economy (Basic)", checked: "1 bag, 23 kg (50 lb)", cabin: "1 bag + personal item, 10 kg total" },
    ],
    baggageNote:
      "Extra bag on US–Japan: $200. Personal item max 40×30×20 cm from July 2026. Booking by phone costs $25; online is free.",
    tips: [
      {
        title: "Haneda vs Narita",
        text: "Haneda (HND) is closer to central Tokyo—30 min vs 60+ min from Narita. Most US flights now use Haneda.",
      },
      {
        title: "THE Room business class",
        text: "ANA's 777-300ER has 'THE Room'—64 private suites with doors in a 1-2-1 layout. Not every 777 has it yet; check your aircraft type.",
      },
      {
        title: "United partnership",
        text: "ANA and United share a transpacific joint venture. You can book ANA flights with United miles and vice versa.",
      },
    ],
    destinations: ["tokyo"],
    extraFaqs: [
      {
        q: "Does ANA fly direct from the US to Japan?",
        a: "Yes. ANA flies nonstop from Los Angeles, New York JFK, San Francisco, Chicago, Honolulu, Seattle, Houston and Washington Dulles to Tokyo.",
      },
      {
        q: "What is ANA THE Room?",
        a: "THE Room is ANA's business class suite on the Boeing 777-300ER: a private space with a closing door, direct aisle access, a 24-inch 4K screen and a fully flat bed, in a 1-2-1 layout.",
      },
      {
        q: "How many bags can I check on ANA from the US?",
        a: "Economy Flex/Value: 2 bags up to 23 kg each. Business: 2 bags up to 32 kg each. First: 3 bags up to 32 kg each. Economy Basic includes only 1 checked bag.",
      },
      {
        q: "Can I use United miles on ANA?",
        a: "Yes. ANA and United have a joint venture. You can book ANA flights with United MileagePlus miles through united.com.",
      },
    ],
    sources: [
      { label: "ANA: US flight schedule", url: "https://www.ana.co.jp/en/us/plan-book/fare-conditions/" },
      { label: "ANA: baggage allowance", url: "https://www.ana.co.jp/en/us/plan-book/baggage/checked-baggage/" },
      { label: "ANA: THE Room", url: "https://www.ana.co.jp/en/us/travel-information/international/inflight/guide/c/b777-300er_room/" },
    ],
  },
  delta: {
    checked: "2026-12-18",
    hub: "Atlanta (ATL), Boston, Detroit, Los Angeles, Minneapolis/St. Paul, New York JFK & LGA, Salt Lake City, Seattle",
    alliance: "SkyTeam (founding member)",
    summary:
      "Delta Air Lines is America's largest international carrier with 9 US hubs and Delta One Suites featuring closing doors on A350 and A330-900neo long-haul routes. Partners include Air France-KLM, Virgin Atlantic, Korean Air and LATAM.",
    usAirports: [
      { code: "ATL", city: "Atlanta", note: "Largest hub, most international routes" },
      { code: "JFK", city: "New York JFK", note: "Transatlantic hub, Delta One Lounge" },
      { code: "LAX", city: "Los Angeles", note: "Pacific hub, Delta One Lounge" },
      { code: "SEA", city: "Seattle", note: "Asia gateway, Delta One Lounge" },
      { code: "BOS", city: "Boston", note: "Transatlantic, Delta One Lounge" },
      { code: "DTW", city: "Detroit", note: "Major international hub" },
      { code: "MSP", city: "Minneapolis", note: "Upper Midwest hub" },
      { code: "SLC", city: "Salt Lake City", note: "Western hub" },
    ],
    usNote:
      "Delta flies long-haul international from all 9 hubs. JFK and Atlanta have the most transatlantic routes. Delta One Lounges are only at JFK, LAX, Boston and Seattle—not Atlanta.",
    baggage: [
      { fare: "Delta One", checked: "2 bags, 32 kg (70 lb) each", cabin: "1 bag + personal item" },
      { fare: "Premium Select", checked: "2 bags, 23 kg (50 lb) each", cabin: "1 bag + personal item" },
      { fare: "Delta Comfort+", checked: "Per fare rules (Classic: 1 bag free)", cabin: "1 bag + personal item" },
      { fare: "Main Cabin (Classic)", checked: "1 bag, 23 kg (50 lb)", cabin: "1 bag + personal item" },
      { fare: "Basic Economy", checked: "No free bag on most routes", cabin: "1 personal item only" },
    ],
    baggageNote:
      "Delta SkyMiles Amex cards give cardholder + up to 8 companions a free first checked bag. Silver–Diamond members get extra bags on international flights.",
    tips: [
      {
        title: "Delta One Suite",
        text: "A350-900 and A330-900neo have the Suite with a closing door. The 767-400ER has a newer seat but no door.",
      },
      {
        title: "Delta One Lounge",
        text: "Only 4 locations: JFK, LAX, Boston, Seattle. No lounge in Atlanta. From Jan 2027, Basic Business fares don't include lounge access.",
      },
      {
        title: "Fare names changed",
        text: "Delta now sells Main, Comfort+, Premium Select and Delta One, each as Basic, Classic or Extra. The old 'Main Cabin' name is out.",
      },
      {
        title: "No change fees",
        text: "Classic and Extra tickets (not Basic) have no change fees on flights starting in the US or Canada.",
      },
    ],
    destinations: ["london", "paris", "tokyo"],
    extraFaqs: [
      {
        q: "What is the Delta One Suite?",
        a: "A private business class suite with a closing door, direct aisle access and a fully flat bed, available on the Airbus A350-900 and A330-900neo.",
      },
      {
        q: "Does Delta fly to Africa?",
        a: "Yes. Delta flies nonstop from Atlanta and JFK to Johannesburg, and from JFK to Dakar, Lagos and Accra (some seasonal).",
      },
      {
        q: "Is a checked bag free on Delta international flights?",
        a: "On Main Cabin Classic and higher, yes—1 bag up to 23 kg. Basic Economy does not include a free checked bag on most routes.",
      },
      {
        q: "Does Delta have a lounge in Atlanta?",
        a: "Delta has Sky Clubs in Atlanta but no Delta One Lounge there yet. The closest Delta One Lounges are JFK and Boston.",
      },
    ],
    sources: [
      { label: "Delta: baggage", url: "https://www.delta.com/us/en/baggage/overview" },
      { label: "Delta: Delta One", url: "https://www.delta.com/us/en/delta-one/overview" },
      { label: "Delta: fare classes", url: "https://www.delta.com/us/en/booking-information/fare-classes-background" },
    ],
  },
  "american-airlines": {
    checked: "2026-12-18",
    hub: "Dallas/Fort Worth (DFW), Charlotte, Chicago O'Hare, Los Angeles, Miami, New York JFK, Philadelphia, Phoenix, Washington DCA",
    alliance: "oneworld (founding member)",
    summary:
      "American Airlines is the world's largest airline by fleet size and revenue passenger miles, operating over 950 aircraft to 350+ destinations worldwide. With 10 US hubs, American offers more domestic departures than any other carrier. The airline's Flagship Suite business class on Boeing 777-300ER aircraft features private suites with closing doors, direct aisle access, and lie-flat beds—the only US carrier with door suites in business class. American is a founding member of the oneworld alliance, giving AAdvantage members access to partners like British Airways, Cathay Pacific, Japan Airlines, and Qantas.",
    usAirports: [
      { code: "DFW", city: "Dallas/Fort Worth", note: "Largest hub" },
      { code: "CLT", city: "Charlotte", note: "East Coast hub" },
      { code: "ORD", city: "Chicago O'Hare", note: "Midwest hub" },
      { code: "LAX", city: "Los Angeles", note: "Pacific gateway" },
      { code: "MIA", city: "Miami", note: "Latin America hub" },
      { code: "JFK", city: "New York JFK", note: "Transatlantic hub" },
      { code: "PHL", city: "Philadelphia", note: "Northeast hub" },
      { code: "PHX", city: "Phoenix", note: "Western hub" },
      { code: "DCA", city: "Washington Reagan", note: "Shuttle hub" },
    ],
    usNote:
      "American operates 10 US hubs—more than any other carrier. Dallas/Fort Worth is the largest hub globally; Charlotte handles East Coast connections; Miami is the Latin America gateway; Los Angeles and JFK serve long-haul premium routes; Chicago and Philadelphia cover the Midwest and Northeast. American's Boeing 777-300ER aircraft with Flagship Suite (door suites) fly from Dallas, Los Angeles, Miami, and JFK to London Heathrow, São Paulo, Hong Kong, and Tokyo. The 787-9 fleet has updated Flagship seats without doors.",
    baggage: [
      { fare: "Flagship First/Business", checked: "3 bags, 32 kg (70 lb) each", cabin: "2 bags" },
      { fare: "Premium Economy", checked: "2 bags, 23 kg (50 lb) each", cabin: "1 carry-on + personal item" },
      { fare: "Main Cabin", checked: "1 bag, 23 kg (50 lb)", cabin: "1 carry-on + personal item" },
      { fare: "Basic Economy", checked: "No free bag", cabin: "1 personal item only" },
    ],
    baggageNote:
      "AAdvantage credit card holders get first checked bag free on domestic American flights. Elite status includes additional bags.",
    tips: [
      { title: "Flagship Suite vs Flagship seat", text: "The 777-300ER has Flagship Suite with closing doors. The 787-9 has Flagship seats without doors. Check the aircraft type before booking if you want the door." },
      { title: "Flagship Lounge", text: "Flagship Lounges at JFK, LAX, Miami, Chicago, Dallas, and Philadelphia have à la carte dining, premium bars, and spa showers. Access for Flagship First/Business international travelers." },
      { title: "oneworld sweet spots", text: "AAdvantage miles can book British Airways Club Suite (door suite) for 57,500 miles, Cathay Pacific business for 70,000, or Qantas first for 115,000 one-way." },
      { title: "Upgrade priority", text: "Systemwide upgrades (SWUs) can upgrade any fare to business class. Executive Platinum gets 8 SWUs per year, Platinum Pro gets 4." },
      { title: "Credit card shortcut", text: "Spending $40,000/year on the Citi AAdvantage Executive card earns 10,000 Loyalty Points—a shortcut to status qualification." },
      { title: "Web Special fares", text: "Look for discounted business class 'Web Special' fares that are 30-50% cheaper than full Flagship fares but still include lounge access and lie-flat seats." },
    ],
    destinations: ["london", "tokyo", "paris"],
    extraFaqs: [
      { q: "What is American Airlines Flagship Suite?", a: "A private business class suite with a closing door, direct aisle access, lie-flat bed, and 18.5-inch screen. Only available on Boeing 777-300ER aircraft flying from Dallas, LA, Miami, and JFK." },
      { q: "Which American Airlines planes have Flagship Suite?", a: "Only the Boeing 777-300ER has Flagship Suite with closing doors. The 787-9 and 787-8 have updated Flagship business seats without doors. The 777-200 has an older reverse-herringbone seat." },
      { q: "Is a checked bag free on American Airlines?", a: "Main Cabin includes 1 free checked bag on international flights. Domestic Main Cabin does not include a free bag. Basic Economy never includes free checked bags." },
      { q: "What is AAdvantage Executive Platinum?", a: "American's top elite status tier requiring $200,000 spent or 200,000 Loyalty Points. Benefits include 8 systemwide upgrades, unlimited domestic upgrades, and bonus miles." },
      { q: "Can I get upgraded on American Airlines?", a: "Elite members get complimentary upgrades when available. Executive Platinum and Platinum Pro members also get Systemwide Upgrades that work on any fare to any cabin." },
      { q: "What oneworld airlines can I book with AAdvantage miles?", a: "All oneworld partners including British Airways, Cathay Pacific, Japan Airlines, Qantas, Qatar Airways, Finnair, Iberia, and Royal Air Maroc." },
      { q: "Where are American Airlines Flagship Lounges?", a: "New York JFK, Los Angeles, Miami, Chicago O'Hare, Dallas/Fort Worth, and Philadelphia. Access for Flagship First and Business passengers on international flights." },
      { q: "What is American Airlines Premium Economy?", a: "A cabin between economy and business with extra legroom, wider seats, enhanced meals, and 2 free checked bags. Called 'Premium Economy' on widebody international flights." },
    ],
    sources: [
      { label: "American: baggage", url: "https://www.aa.com/i18n/travel-info/baggage/baggage.jsp" },
      { label: "American: Flagship", url: "https://www.aa.com/i18n/travel-info/experience/seats/flagship-business.jsp" },
    ],
  },
  "united-airlines": {
    checked: "2026-12-18",
    hub: "Newark, Chicago O'Hare, Denver, Houston, Los Angeles, San Francisco, Washington Dulles",
    alliance: "Star Alliance (founding member)",
    summary:
      "United Airlines is the third-largest airline in the world by fleet size and has the largest international route network of any US carrier, flying to over 340 destinations from 7 hubs. United Polaris business class features lie-flat seats with direct aisle access and dedicated Polaris Lounges with pre-flight à la carte dining at six major US airports. The airline is a founding member of Star Alliance, giving MileagePlus members access to 26 partner airlines worldwide. United operates the most Boeing 777s and 787 Dreamliners of any US carrier, with Premium Plus (premium economy) available on most long-haul flights.",
    usAirports: [
      { code: "EWR", city: "Newark", note: "Transatlantic hub" },
      { code: "ORD", city: "Chicago O'Hare", note: "Global hub" },
      { code: "DEN", city: "Denver", note: "Mountain West hub" },
      { code: "IAH", city: "Houston", note: "Latin America gateway" },
      { code: "LAX", city: "Los Angeles", note: "Pacific hub" },
      { code: "SFO", city: "San Francisco", note: "Pacific hub" },
      { code: "IAD", city: "Washington Dulles", note: "East Coast international" },
    ],
    usNote:
      "United operates from 7 hubs across the US. Newark is the primary transatlantic gateway; San Francisco and Los Angeles serve Asia-Pacific; Houston handles Latin America; Chicago O'Hare is the global connector; Denver covers the Mountain West; and Washington Dulles serves government and diplomatic travelers. United Polaris Lounges with pre-flight dining are at Newark, Chicago, Houston, Los Angeles, San Francisco, and Washington Dulles. The airline flies the most widebody aircraft of any US carrier.",
    baggage: [
      { fare: "United Polaris (Business)", checked: "2 bags, 32 kg (70 lb) each", cabin: "2 bags" },
      { fare: "United Premium Plus", checked: "2 bags, 23 kg (50 lb) each", cabin: "1 carry-on + personal item" },
      { fare: "Economy", checked: "1 bag, 23 kg (50 lb) on intl", cabin: "1 carry-on + personal item" },
      { fare: "Basic Economy", checked: "No free bag on most routes", cabin: "1 personal item only" },
    ],
    baggageNote:
      "United credit card holders get first checked bag free. MileagePlus Premier members get additional bags.",
    tips: [
      { title: "Polaris Lounge dining", text: "Polaris Lounges have à la carte dining—a full meal before your flight so you can skip the onboard meal and maximize sleep time." },
      { title: "Star Alliance sweet spots", text: "United miles can book ANA first class Japan–US for 110,000 miles, Lufthansa first for 132,000, or Singapore Suites for 220,000—often with no fuel surcharges." },
      { title: "No change fees", text: "United eliminated change fees on most tickets (not Basic Economy) for flights starting in the US. Changes to Basic Economy require a $99 fee." },
      { title: "Premium Plus worth it?", text: "United's premium economy cabin with 38-inch pitch, free alcohol, and 2 free checked bags. Worth the upgrade on 10+ hour flights if business is too expensive." },
      { title: "PQP earning", text: "United status is based on Premier Qualifying Points (PQP) from spending, not just miles flown. Credit card spending can count toward status." },
      { title: "Upgrade priority", text: "Complimentary upgrades go to elite status members. 1K > Platinum > Gold > Silver. Book full-fare economy for best upgrade chances." },
    ],
    destinations: ["london", "tokyo", "singapore"],
    extraFaqs: [
      { q: "What is United Polaris?", a: "United's international business class with lie-flat seats featuring direct aisle access, premium bedding, and dedicated Polaris Lounges with pre-flight à la carte dining." },
      { q: "Where are United Polaris Lounges?", a: "Newark, Chicago O'Hare, Houston, Los Angeles, San Francisco, and Washington Dulles. Access is for Polaris business class passengers on departure day." },
      { q: "Can I use United miles on partner airlines?", a: "Yes. United MileagePlus miles can be redeemed on all 26 Star Alliance airlines including Lufthansa, ANA, Singapore Airlines, Air Canada, Swiss, and Turkish Airlines." },
      { q: "What is United Premium Plus?", a: "United's premium economy cabin with extra legroom (38 inches), wider seats, free alcohol, enhanced meals, and 2 free checked bags. Available on most long-haul international flights." },
      { q: "Does United have a first class?", a: "United has domestic first class on 2-cabin aircraft, but no international first class. The highest cabin on international widebody flights is Polaris business class." },
      { q: "How do I earn United status?", a: "Earn Premier Qualifying Points (PQP) from flights and credit card spending. Silver requires 4,000 PQP, Gold 8,000, Platinum 12,000, and 1K requires 18,000 PQP." },
      { q: "What planes does United fly internationally?", a: "Boeing 777-200/300ER, Boeing 787-8/9/10 Dreamliner, and Boeing 767-300ER. The 777-300ER and 787-10 have the newest Polaris seats." },
      { q: "Is Wi-Fi free on United?", a: "United offers free Wi-Fi for MileagePlus members on domestic flights (started 2024). International flights have paid Wi-Fi." },
    ],
    sources: [
      { label: "United: baggage", url: "https://www.united.com/en/us/baggage" },
      { label: "United: Polaris", url: "https://www.united.com/en/us/fly/travel/inflight/united-polaris.html" },
    ],
  },
  "southwest-airlines": {
    checked: "2026-12-18",
    hub: "No traditional hubs—focus cities: Dallas Love, Denver, Las Vegas, Chicago Midway, Phoenix, Baltimore",
    alliance: "No alliance",
    summary:
      "Southwest Airlines is the largest domestic carrier in the United States by passengers boarded and the only major US airline that includes two free checked bags on every fare. Founded in 1971 and headquartered in Dallas, Southwest operates an all-Boeing 737 fleet to over 120 destinations across the US, Mexico, the Caribbean, and Central America. Unlike traditional carriers, Southwest uses a point-to-point network with no traditional hubs—instead relying on focus cities like Denver, Las Vegas, and Phoenix. The airline is known for no change fees, no assigned seating, and a customer-friendly cancellation policy that gives you a full travel credit instead of a voucher.",
    usAirports: [
      { code: "DAL", city: "Dallas Love Field", note: "Headquarters" },
      { code: "DEN", city: "Denver", note: "Largest focus city" },
      { code: "LAS", city: "Las Vegas", note: "Major focus city" },
      { code: "MDW", city: "Chicago Midway", note: "Midwest focus city" },
      { code: "PHX", city: "Phoenix", note: "Western focus city" },
      { code: "BWI", city: "Baltimore", note: "East Coast focus city" },
    ],
    usNote:
      "Southwest operates from over 120 airports in the US but uses a point-to-point model rather than traditional hub-and-spoke. Focus cities with the most flights include Denver (largest), Dallas Love Field (headquarters), Las Vegas, Phoenix, Chicago Midway, and Baltimore/Washington. Southwest is the only major carrier at Dallas Love Field due to the Wright Amendment legacy. International flights go only to Mexico, the Caribbean, and Central America—no transatlantic or transpacific service.",
    baggage: [
      { fare: "All fares", checked: "2 bags, 23 kg (50 lb) each FREE", cabin: "1 carry-on + 1 personal item" },
    ],
    baggageNote:
      "Two free checked bags on every fare—no other major US airline offers this.",
    tips: [
      { title: "No assigned seats", text: "Southwest uses open seating. Check in exactly 24 hours before departure for the best boarding position (A1 is first to board, C60 is last)." },
      { title: "Companion Pass", text: "Earn 135,000 qualifying points in a calendar year and a designated companion flies free (just pay taxes) for the rest of that year plus the entire next year. Points from credit card sign-up bonuses count toward the total." },
      { title: "No change fees", text: "All Southwest fares can be changed without a fee. If the new fare is cheaper, you get the difference as travel credit that never expires." },
      { title: "Early Bird Check-In", text: "Pay $15–$25 per person per flight and Southwest automatically checks you in before the 24-hour window opens. Worth it for peak travel when good boarding positions fill fast." },
      { title: "Credit card perks", text: "The Southwest Rapid Rewards Priority Card gives 4 upgraded boardings per year, 7,500 anniversary points, and spending counts toward Companion Pass." },
      { title: "Wanna Get Away Plus vs Wanna Get Away", text: "Plus fares cost more but are transferable if you can't use the flight. Regular Wanna Get Away is non-transferable but cheapest." },
      { title: "Hawaii flights", text: "Southwest flies to all four main Hawaiian islands from several California airports. These are their longest routes at about 5–6 hours on Boeing 737 MAX aircraft." },
    ],
    destinations: [],
    extraFaqs: [
      { q: "Does Southwest have business class?", a: "No. Southwest has an all-economy cabin with no first or business class. All seats are the same, though seats in the front rows and exit rows have slightly more legroom." },
      { q: "How many bags are free on Southwest?", a: "Two checked bags up to 50 lb (23 kg) each are free on every Southwest fare. This is unique among major US airlines." },
      { q: "Does Southwest fly internationally?", a: "Southwest flies to Mexico, the Caribbean, and Central America, but not to Europe, Asia, or Africa. All flights are on Boeing 737 aircraft." },
      { q: "What is Southwest Companion Pass?", a: "Earn 135,000 qualifying points in a calendar year and a designated companion flies free (just pay taxes) for the rest of that year plus the entire next year. Points from credit card sign-up bonuses count." },
      { q: "Can I choose my seat on Southwest?", a: "No. Southwest uses open seating. You choose when you board based on your boarding position (A1-A60, B1-B60, C1-C60). Check in exactly 24 hours before departure for the best position." },
      { q: "What is Early Bird Check-In?", a: "A paid add-on ($15–$25) where Southwest automatically checks you in before the 24-hour window opens. You still board in the A or B group, just not at the very front." },
      { q: "Does Southwest fly to Hawaii?", a: "Yes. Southwest flies to all four main Hawaiian islands (Honolulu, Maui, Kona, Lihue) from several California airports including Oakland, San Jose, Sacramento, San Diego, and Los Angeles." },
      { q: "What planes does Southwest fly?", a: "Southwest operates an all-Boeing 737 fleet including 737-700, 737-800, and 737 MAX 8. All aircraft have the same cabin layout with no first or business class." },
    ],
    sources: [
      { label: "Southwest: baggage", url: "https://www.southwest.com/help/baggage" },
    ],
  },
  jetblue: {
    checked: "2026-12-25",
    hub: "New York JFK (focus city), Boston, Fort Lauderdale, Los Angeles, Orlando",
    alliance: "No alliance",
    summary:
      "JetBlue Airways is the sixth-largest US carrier and operates one of the best domestic business class products in the country: JetBlue Mint. The airline is based in New York with focus cities at JFK, Boston, Fort Lauderdale, Los Angeles, and Orlando. In 2021, JetBlue began transatlantic service to Europe, now serving 7 destinations: London Gatwick, London Heathrow, Paris, Amsterdam, Dublin (seasonal), Milan (seasonal), and Barcelona (from 2026). JetBlue Mint business class featuring private suites and closing doors to routes previously dominated by legacy carriers. JetBlue is known for free Wi-Fi on all flights, the most legroom in coach of any US airline (32–33 inches standard, up to 41 inches in Even More Space seats), and a modern fleet of Airbus A220s, A320s, and A321LRs. The airline has no first class but positions Mint as a premium alternative at competitive prices.",
    usAirports: [
      { code: "JFK", city: "New York JFK", note: "Largest focus city" },
      { code: "BOS", city: "Boston", note: "Major focus city" },
      { code: "FLL", city: "Fort Lauderdale", note: "Florida hub" },
      { code: "LAX", city: "Los Angeles", note: "West Coast Mint hub" },
      { code: "MCO", city: "Orlando", note: "Florida focus city" },
    ],
    usNote:
      "JetBlue operates from over 100 destinations with its largest presence at New York JFK, which serves as its primary focus city. Boston is the second-largest base and also offers transatlantic Mint service. Fort Lauderdale and Orlando anchor the Florida network, while Los Angeles serves West Coast transcontinental Mint routes. JetBlue doesn't use traditional hubs—it flies a point-to-point model with connecting options. The airline flies to the Caribbean, Latin America, and Europe (London LGW/LHR, Paris, Amsterdam, Dublin, Milan, Barcelona) with Mint business class.",
    baggage: [
      { fare: "Mint", checked: "2 bags, 32 kg (70 lb) each", cabin: "1 carry-on + 1 personal item" },
      { fare: "Blue Extra", checked: "1 bag, 23 kg (50 lb)", cabin: "1 carry-on + 1 personal item" },
      { fare: "Blue Basic", checked: "No free bag", cabin: "1 personal item only" },
    ],
    baggageNote:
      "JetBlue credit card holders get first checked bag free. Mosaic members get 2 free checked bags.",
    tips: [
      { title: "Mint Suite vs Mint Studio", text: "Mint Suite seats have a closing door for privacy. Mint Studio (front row, seats 1A/1F) is larger with more storage but has no door. Both are lie-flat beds." },
      { title: "Transatlantic Mint deals", text: "JetBlue Mint to London or Paris often costs $1,500–$2,500 round trip—significantly less than legacy carrier business class on the same routes. Book early for the best prices." },
      { title: "Free Wi-Fi", text: "JetBlue includes free Fly-Fi (high-speed Wi-Fi) on all flights with no purchase required. Stream movies, work, or browse at no extra cost." },
      { title: "Even More Space seats", text: "JetBlue's extra-legroom economy seats at the front of the cabin and exit rows have up to 41 inches of pitch. These get early boarding and faster deplaning." },
      { title: "TrueBlue points never expire", text: "Unlike most airline programs, JetBlue TrueBlue points don't expire as long as your account is open—no need to worry about activity requirements." },
      { title: "Mosaic status perks", text: "JetBlue's elite status (Mosaic) gets 2 free checked bags, free Even More Space when available, priority boarding, and waived same-day change fees. Earn it at 15,000 tiles or 30 flights plus $5,000 spent." },
    ],
    destinations: ["london", "paris", "amsterdam", "dublin"],
    extraFaqs: [
      { q: "What is JetBlue Mint?", a: "JetBlue's business class product featuring lie-flat seats in a 1-1 or 2-2 configuration. On A321LR aircraft flying transatlantic, Mint Suites have closing doors for complete privacy." },
      { q: "Does JetBlue Mint have closing doors?", a: "Yes, on A321LR aircraft (used on London and Paris routes). Mint Suite seats have closing doors. The Mint Studio seats in row 1 are larger but don't have doors." },
      { q: "Does JetBlue fly to Europe?", a: "Yes. JetBlue flies from JFK and Boston to 7 European cities: London Gatwick, London Heathrow, Paris CDG, Amsterdam, Dublin (seasonal), Milan Malpensa (seasonal), and Barcelona (from 2026)." },
      { q: "Is Wi-Fi free on JetBlue?", a: "Yes. JetBlue includes free Fly-Fi (high-speed Wi-Fi) on all flights with no purchase required—stream, browse, or work at no extra cost." },
      { q: "What is the JetBlue legroom like?", a: "JetBlue has the most legroom in coach of any US airline: 32–33 inches in core seats, up to 41 inches in Even More Space seats at the front and exit rows." },
      { q: "How do I earn JetBlue Mosaic status?", a: "Earn 15,000 tiles in a calendar year, or complete 30 flights plus spend $5,000. Mosaic gets 2 free checked bags, free Even More Space, and priority boarding." },
      { q: "What planes does JetBlue fly?", a: "JetBlue operates Airbus A220-300, A320, A321neo, and A321LR aircraft. The A321LR flies transatlantic routes with Mint Suites." },
      { q: "Does JetBlue have a first class?", a: "No traditional first class. JetBlue Mint is their premium product—a lie-flat business class available on transcontinental and transatlantic routes." },
    ],
    sources: [
      { label: "JetBlue: Mint", url: "https://www.jetblue.com/flying-with-us/mint" },
    ],
  },
  "alaska-airlines": {
    checked: "2026-12-18",
    hub: "Seattle, Los Angeles, San Francisco, Portland, Anchorage",
    alliance: "oneworld (joined 2021)",
    summary:
      "Alaska Airlines is the fifth-largest US carrier and the dominant airline on the West Coast, with hubs in Seattle, Los Angeles, San Francisco, and Portland. In 2021, Alaska joined the oneworld alliance, giving Mileage Plan members access to redeem miles on partners like Cathay Pacific, JAL, British Airways, and Qantas—often at better rates than those airlines' own programs. Alaska operates an all-Boeing fleet (737s and MAX) plus Embraer 175s on regional routes. The airline is consistently ranked highest in customer satisfaction among traditional carriers and is known for its generous mileage program, annual companion fare benefit for credit card holders, and free texting on all flights.",
    usAirports: [
      { code: "SEA", city: "Seattle", note: "Primary hub" },
      { code: "LAX", city: "Los Angeles", note: "Major hub" },
      { code: "SFO", city: "San Francisco", note: "Focus city" },
      { code: "PDX", city: "Portland", note: "Focus city" },
      { code: "ANC", city: "Anchorage", note: "Alaska hub" },
    ],
    usNote:
      "Alaska Airlines operates from over 120 destinations but concentrates on the West Coast. Seattle is the primary hub with over 300 daily departures. Los Angeles and San Francisco serve as major focus cities for transcontinental traffic. Portland and Anchorage round out the core network. Alaska acquired Virgin America in 2016 and integrated it fully by 2019. The airline doesn't fly long-haul international (only Mexico and Costa Rica), but its oneworld partnership (joined 2021) lets you book partner flights worldwide—including lie-flat business class to Asia and Europe—with Alaska miles.",
    baggage: [
      { fare: "First Class", checked: "2 bags, 23 kg (50 lb) each", cabin: "1 carry-on + 1 personal item" },
      { fare: "Main/Saver", checked: "1 bag, 23 kg (50 lb)", cabin: "1 carry-on + 1 personal item" },
    ],
    baggageNote:
      "Alaska credit card holders get first checked bag free plus a companion fare.",
    tips: [
      { title: "Best oneworld sweet spots", text: "Alaska miles can book Cathay Pacific business class Hong Kong–US for 50,000 miles one-way, JAL business Japan–US for 60,000, or Emirates first class for 100,000—often better than transferring points elsewhere." },
      { title: "Companion fare", text: "Alaska Visa cardholders get one companion fare per year: buy one ticket on Alaska and a companion pays just $99 plus taxes. Valid on most Alaska-operated flights." },
      { title: "No lie-flat on Alaska", text: "Alaska First Class has recliner seats with more legroom, free meals and drinks, but no lie-flat beds. For lie-flat, use Alaska miles to book partner airlines like Cathay Pacific or British Airways." },
      { title: "Free texting", text: "Alaska includes free iMessage, WhatsApp, and Facebook Messenger on all Wi-Fi-equipped flights. Full internet requires payment." },
      { title: "Lounge access", text: "Alaska Lounges are in Seattle, Anchorage, Los Angeles, San Francisco, Portland, and New York JFK. First Class passengers and MVP Gold 75K members get free access." },
      { title: "No award charts for some partners", text: "Alaska moved to dynamic pricing for some partner awards in 2023 but still publishes fixed rates for most oneworld partners. Check the partner award chart on Alaska's website before booking." },
    ],
    destinations: [],
    extraFaqs: [
      { q: "Does Alaska Airlines have lie-flat seats?", a: "No. Alaska First Class has recliner seats with more legroom. For lie-flat business class, use Alaska miles to book partner airlines like Cathay Pacific, JAL, or British Airways." },
      { q: "Can I use Alaska miles on other airlines?", a: "Yes. Alaska Mileage Plan partners include all oneworld airlines (American, British Airways, Cathay Pacific, JAL, Qantas, Qatar Airways, etc.) plus non-oneworld partners like Emirates, Icelandair, and Singapore Airlines." },
      { q: "Does Alaska fly to Asia or Europe?", a: "No. Alaska's only international routes are to Mexico and Costa Rica. For Asia and Europe, use Alaska miles to book oneworld partners like JAL, Cathay Pacific, or British Airways." },
      { q: "What is the Alaska companion fare?", a: "Alaska Visa cardholders get one companion fare per year: buy one ticket on Alaska and a companion pays just $99 plus taxes. Valid on most Alaska-operated flights within the US." },
      { q: "What oneworld airlines can I book with Alaska miles?", a: "All oneworld airlines including American, British Airways, Cathay Pacific, Japan Airlines, Qantas, Qatar Airways, Finnair, Iberia, Royal Air Maroc, and others. Alaska also partners with Emirates and Singapore Airlines." },
      { q: "Can I upgrade on Alaska with miles?", a: "Yes. MVP Gold and Gold 75K members get complimentary upgrades to First Class when available. Others can use miles or cash to upgrade at check-in or online." },
      { q: "What planes does Alaska fly?", a: "Alaska operates Boeing 737-700, 737-800, 737-900ER, and 737 MAX 9 aircraft, plus Embraer 175s operated by regional partners. All mainline aircraft have First Class and Premium Class cabins." },
      { q: "Does Alaska have free Wi-Fi?", a: "Alaska offers free texting (iMessage, WhatsApp, Facebook Messenger) on all Wi-Fi-equipped flights. Full internet access requires payment." },
    ],
    sources: [
      { label: "Alaska: baggage", url: "https://www.alaskaair.com/content/travel-info/baggage/checked-bags" },
    ],
  },
  "spirit-airlines": {
    checked: "2026-12-19",
    hub: "Fort Lauderdale (FLL), Orlando (MCO), Las Vegas (LAS), Detroit (DTW)",
    alliance: "No alliance",
    summary:
      "Spirit Airlines is an ultra-low-cost carrier (ULCC) with the lowest base fares in the US. The airline operates an all-Airbus fleet to over 90 destinations across the Americas. Spirit pioneered the unbundled pricing model in the US—the base fare includes only a seat and small personal item (18x14x8 inches), while checked bags, carry-ons, seat selection, drinks, and snacks all cost extra. This model works best for travelers who pack light in a backpack and want rock-bottom prices. Spirit's Big Front Seat offers extra legroom without paying for first class, and the airline's $9 Fare Club (now called Discount Den) offers members-only discounts.",
    usAirports: [
      { code: "FLL", city: "Fort Lauderdale", note: "Largest hub" },
      { code: "MCO", city: "Orlando", note: "Major hub" },
      { code: "LAS", city: "Las Vegas", note: "Western hub" },
      { code: "DTW", city: "Detroit", note: "Midwest hub" },
      { code: "ATL", city: "Atlanta", note: "Focus city" },
      { code: "LAX", city: "Los Angeles", note: "Focus city" },
      { code: "DFW", city: "Dallas", note: "Focus city" },
      { code: "ORD", city: "Chicago", note: "O'Hare focus city" },
    ],
    usNote:
      "Spirit operates from 90+ US cities with focus on leisure routes. Fort Lauderdale is the largest hub serving Florida and Caribbean destinations; Orlando handles theme park traffic; Las Vegas covers Western leisure travel; Detroit serves the Midwest. Spirit flies throughout Latin America and the Caribbean but has no transatlantic or transpacific routes. In 2024, Spirit filed for Chapter 11 bankruptcy but continues normal operations while restructuring.",
    baggage: [
      { fare: "Bare Fare", checked: "No free bag ($35-$65)", cabin: "1 personal item (18x14x8 in)" },
      { fare: "Big Front Seat", checked: "No free bag", cabin: "1 personal item" },
      { fare: "Bundle (Go/Shortcut)", checked: "1 bag, 18 kg (40 lb)", cabin: "Carry-on included" },
    ],
    baggageNote:
      "Personal item must fit under seat (18x14x8 in). Carry-ons and checked bags cost extra unless you buy a bundle. Prices are lower if added during booking.",
    tips: [
      { title: "Personal item size", text: "Spirit's free personal item is small (18x14x8 in)—about the size of a backpack that fits under the seat. Measure your bag—if it doesn't fit the sizer, you'll pay $65+ at the gate for a carry-on." },
      { title: "Big Front Seat", text: "Spirit's Big Front Seat has 36 inches of legroom and extra width for about $25-$75 more. No extra baggage included, but worth it on 3+ hour flights." },
      { title: "Book bags in advance", text: "Checked bags are $35-$45 during booking, $55 at check-in, $65+ at the gate. The price only goes up, so add bags when you book." },
      { title: "Discount Den membership", text: "Pay $69.95/year for the Spirit Discount Den (formerly $9 Fare Club) to access members-only fares. Worth it if you fly Spirit 2+ times a year." },
      { title: "Bundle vs à la carte", text: "Spirit's bundles (Go, Shortcut) include bags and seats at a discount vs buying separately. Compare total cost before choosing Bare Fare." },
      { title: "Seat assignment", text: "Bare Fare assigns seats at check-in. Pay $5-$50 to choose your seat, or check in exactly 24 hours early to get the best remaining free seat." },
    ],
    destinations: ["cancun", "punta-cana", "san-jose-costa-rica"],
    extraFaqs: [
      { q: "Does Spirit include a checked bag?", a: "No. Spirit's base fare includes only a small personal item (18x14x8 in). Checked bags cost $35-$65 depending on when you add them—cheapest during booking, most expensive at the gate." },
      { q: "Is Spirit Airlines safe?", a: "Yes. Spirit is a certified US airline regulated by the FAA with the same safety standards as Delta, United, and American. All US airlines meet strict FAA safety requirements." },
      { q: "Why is Spirit so cheap?", a: "Spirit unbundles everything. The base fare is just a seat and personal item—bags, seat selection, drinks, and snacks all cost extra. This lets passengers who pack light pay less." },
      { q: "Does Spirit fly internationally?", a: "Spirit flies to Mexico, Central America, South America, and the Caribbean (including Cancun, Puerto Rico, Jamaica, Dominican Republic, and Colombia), but not to Europe or Asia." },
      { q: "What is Spirit's Big Front Seat?", a: "Extra-legroom seats (36 inches) at the front of the plane with wider width. No extra baggage included, but more comfort than standard seats for $25-$75 more." },
      { q: "What is Spirit Discount Den?", a: "A $69.95/year membership that gives access to members-only fares and discounts. Worth it if you fly Spirit twice a year or more." },
      { q: "Can I bring a carry-on on Spirit?", a: "Only if you pay for it. Spirit's base fare includes only a personal item (18x14x8 in). Carry-on bags cost $35-$65 extra." },
      { q: "What planes does Spirit fly?", a: "Spirit operates an all-Airbus fleet including A319, A320, and A320neo aircraft. All have a single-class economy cabin." },
    ],
    sources: [
      { label: "Spirit: bag prices", url: "https://www.spirit.com/optional-services" },
      { label: "Spirit: personal item size", url: "https://www.spirit.com/bag-options" },
    ],
  },
  "frontier-airlines": {
    checked: "2026-12-19",
    hub: "Denver (DEN), Orlando (MCO), Las Vegas (LAS), Miami (MIA)",
    alliance: "No alliance",
    summary:
      "Frontier Airlines is an ultra-low-cost carrier (ULCC) headquartered in Denver, operating an all-Airbus fleet to 100+ destinations across North America and the Caribbean. Like Spirit, Frontier uses unbundled pricing—the base fare includes only a seat and small personal item, while bags, seat selection, and refreshments cost extra. Frontier's animal-themed aircraft (each plane features a different wildlife painting on the tail) and green initiatives (most fuel-efficient US airline) set it apart. The Discount Den membership offers members-only fares, and the GoWild pass provides unlimited flights for a monthly fee.",
    usAirports: [
      { code: "DEN", city: "Denver", note: "Primary hub" },
      { code: "MCO", city: "Orlando", note: "Florida hub" },
      { code: "LAS", city: "Las Vegas", note: "Western hub" },
      { code: "MIA", city: "Miami", note: "Florida hub" },
      { code: "PHX", city: "Phoenix", note: "Focus city" },
      { code: "ATL", city: "Atlanta", note: "Focus city" },
      { code: "CLE", city: "Cleveland", note: "Focus city" },
      { code: "PHL", city: "Philadelphia", note: "Focus city" },
    ],
    usNote:
      "Frontier flies to 100+ US cities, Mexico, Caribbean, and Central America. No transatlantic flights.",
    baggage: [
      { fare: "Standard fare", checked: "No free bag ($49-$79)", cabin: "1 personal item (18x14x8 in)" },
      { fare: "The Works bundle", checked: "1 bag, 23 kg (50 lb)", cabin: "Carry-on included" },
      { fare: "The Perks bundle", checked: "1 bag, 23 kg (50 lb)", cabin: "1 personal item" },
    ],
    baggageNote:
      "Personal item must be 18x14x8 in. Carry-on is $59-$89 depending on when you add it. Bundle deals often save $30-$50 vs buying separately.",
    tips: [
      { title: "Discount Den", text: "Frontier's $59.99/year membership unlocks lower fares, often $10-$30 off per flight. Worth it after 2-3 flights." },
      { title: "Kids Fly Free", text: "Children 14 and under fly free on select routes with a paid adult fare. Check eligible routes before booking." },
      { title: "GoWild Pass", text: "Frontier's all-you-can-fly pass costs $499-$799/year for unlimited domestic flights (standby, day-of booking). Best for flexible travelers." },
      { title: "Stretch seating", text: "Frontier's Stretch seats have 4+ extra inches of legroom. Worth $20-$40 on longer flights." },
    ],
    destinations: ["cancun", "punta-cana", "san-jose-costa-rica"],
    extraFaqs: [
      { q: "Does Frontier include a checked bag?", a: "No. Frontier's base fare includes only a small personal item. Checked bags cost $49-$79 depending on when you add them." },
      { q: "What is Frontier Discount Den?", a: "A $59.99/year membership that unlocks lower fares, typically $10-$30 off per flight." },
      { q: "What is Frontier GoWild Pass?", a: "An all-you-can-fly annual pass ($499-$799) for unlimited domestic flights. Bookings are standby, day-of only." },
      { q: "Does Frontier fly to Europe?", a: "No. Frontier flies domestically and to Mexico, Central America, and the Caribbean only." },
    ],
    sources: [
      { label: "Frontier: bag prices", url: "https://www.flyfrontier.com/travel/travel-info/bag-options/" },
      { label: "Frontier: Discount Den", url: "https://www.flyfrontier.com/ways-to-save/discount-den/" },
    ],
  },
  "hawaiian-airlines": {
    checked: "2026-12-25",
    hub: "Honolulu (HNL), Maui (OGG)",
    alliance: "No alliance (Alaska Airlines merger pending)",
    summary:
      "Hawaiian Airlines is the only US carrier focused on Hawaii. Nonstop flights from 15+ US cities to Honolulu and Maui, plus inter-island flights. Known for Hawaiian hospitality, complimentary meals, and competitive fares to Hawaii.",
    usAirports: [
      { code: "LAX", city: "Los Angeles", note: "Multiple daily" },
      { code: "SFO", city: "San Francisco", note: "Multiple daily" },
      { code: "SEA", city: "Seattle", note: "Daily" },
      { code: "PDX", city: "Portland", note: "Daily" },
      { code: "SJC", city: "San Jose", note: "Daily" },
      { code: "LGB", city: "Long Beach", note: "Daily" },
      { code: "SMF", city: "Sacramento", note: "Daily" },
      { code: "OAK", city: "Oakland", note: "Daily" },
      { code: "SAN", city: "San Diego", note: "Daily" },
      { code: "PHX", city: "Phoenix", note: "Daily" },
      { code: "LAS", city: "Las Vegas", note: "Daily" },
      { code: "JFK", city: "New York", note: "5x weekly nonstop" },
      { code: "BOS", city: "Boston", note: "SUSPENDED Aug 2025" },
    ],
    usNote:
      "Hawaiian flies from West Coast, Phoenix, Las Vegas, and New York JFK to Hawaii. Boston is currently suspended (Aug 2025). Austin service ended March 2025. Inter-island flights connect all major islands.",
    baggage: [
      { fare: "Main Cabin", checked: "1 bag, 23 kg (50 lb)", cabin: "1 carry-on + 1 personal item" },
      { fare: "Main Cabin Basic", checked: "No free bag", cabin: "1 personal item only" },
      { fare: "First Class", checked: "2 bags, 32 kg (70 lb) each", cabin: "1 carry-on + 1 personal item" },
      { fare: "Extra Comfort", checked: "2 bags, 23 kg (50 lb) each", cabin: "1 carry-on + 1 personal item" },
    ],
    baggageNote:
      "Main Cabin includes 1 free checked bag on flights to/from Hawaii. Main Cabin Basic has no free checked bag.",
    tips: [
      { title: "Complimentary meals", text: "Hawaiian serves free hot meals and drinks (including beer and wine) on all flights to Hawaii—no other US carrier does this in economy." },
      { title: "Inter-island flights", text: "Hawaiian dominates inter-island routes. Book early for $50-$100 each way, or buy an Island Hopper pass for multiple islands." },
      { title: "Alaska merger", text: "Hawaiian and Alaska Airlines are merging. HawaiianMiles will transition to Alaska Mileage Plan—watch for announcements." },
      { title: "East Coast nonstops", text: "Hawaiian flies nonstop from JFK and Boston—10+ hours but no connection needed." },
    ],
    destinations: [],
    extraFaqs: [
      { q: "Does Hawaiian Airlines serve free meals?", a: "Yes. Hawaiian serves complimentary hot meals and drinks (including alcohol) on all flights to and from Hawaii." },
      { q: "Does Hawaiian fly from the East Coast?", a: "Yes. Hawaiian flies nonstop from New York JFK and Boston to Honolulu, about 10-11 hours." },
      { q: "Is Hawaiian merging with Alaska Airlines?", a: "Yes. The merger is pending regulatory approval. HawaiianMiles will eventually transition to Alaska Mileage Plan." },
      { q: "Does Hawaiian include a checked bag?", a: "Main Cabin includes 1 free checked bag. Main Cabin Basic does not include a free bag." },
    ],
    sources: [
      { label: "Hawaiian: baggage", url: "https://www.hawaiianairlines.com/legal/domestic-contract-of-carriage" },
      { label: "Hawaiian: routes", url: "https://www.hawaiianairlines.com/book/routes" },
    ],
  },
  "air-france": {
    checked: "2026-12-19",
    hub: "Paris Charles de Gaulle (CDG)",
    alliance: "SkyTeam",
    summary:
      "Air France flies from 13 US cities to Paris CDG, with connections to Europe, Africa, the Middle East, and Asia. Known for French cuisine onboard, La Première First Class, and good award availability through Flying Blue.",
    usAirports: [
      { code: "JFK", city: "New York", note: "Multiple daily" },
      { code: "LAX", city: "Los Angeles", note: "Daily" },
      { code: "MIA", city: "Miami", note: "Daily" },
      { code: "SFO", city: "San Francisco", note: "Daily" },
      { code: "IAD", city: "Washington, DC", note: "Daily" },
      { code: "ORD", city: "Chicago", note: "Daily" },
      { code: "BOS", city: "Boston", note: "Daily" },
      { code: "ATL", city: "Atlanta", note: "Daily" },
      { code: "DFW", city: "Dallas", note: "Daily" },
      { code: "IAH", city: "Houston", note: "Daily" },
      { code: "DTW", city: "Detroit", note: "Daily" },
      { code: "SEA", city: "Seattle", note: "Seasonal" },
      { code: "DEN", city: "Denver", note: "Seasonal" },
      { code: "LAS", city: "Las Vegas", note: "Daily" },
      { code: "PDX", city: "Portland", note: "Daily" },
      { code: "AUS", city: "Austin", note: "Daily" },
      { code: "SLC", city: "Salt Lake City", note: "Daily" },
      { code: "SAN", city: "San Diego", note: "Daily" },
    ],
    usNote:
      "Air France's own flights only (not Delta codeshares). Some routes are seasonal. Partner KLM adds Amsterdam connections from more US cities.",
    baggage: [
      { fare: "Economy Light", checked: "No free bag", cabin: "1 bag, 12 kg" },
      { fare: "Economy Standard", checked: "1 bag, 23 kg", cabin: "1 bag, 12 kg" },
      { fare: "Economy Flex", checked: "2 bags, 23 kg each", cabin: "1 bag, 12 kg" },
      { fare: "Premium Economy", checked: "2 bags, 23 kg each", cabin: "1 bag, 18 kg" },
      { fare: "Business", checked: "2 bags, 32 kg each", cabin: "2 bags, 18 kg total" },
      { fare: "La Première", checked: "3 bags, 32 kg each", cabin: "2 bags, 18 kg total" },
    ],
    baggageNote:
      "Economy Light (cheapest) has no free checked bag on transatlantic flights. Add baggage cost before comparing.",
    tips: [
      { title: "Economy Light has no bag", text: "Air France's cheapest fare includes no checked bag. Add $70-$100 for a bag when comparing prices." },
      { title: "Flying Blue Promo Rewards", text: "Air France releases discounted award seats monthly. Check the Promo Rewards page for 25-50% off awards to specific destinations." },
      { title: "La Première", text: "Air France's First Class (La Première) is on select 777s from JFK, LAX, and Miami. One of the best First Class products in the sky." },
      { title: "CDG connections", text: "Paris CDG is huge. Allow 90+ minutes for connections, especially between terminals." },
    ],
    destinations: ["paris", "london", "rome", "barcelona", "amsterdam"],
    extraFaqs: [
      { q: "Does Air France Economy include a checked bag?", a: "Economy Standard and Flex include bags. Economy Light (cheapest) does not include a free checked bag." },
      { q: "Which US cities does Air France fly from?", a: "New York JFK, Los Angeles, Miami, San Francisco, Washington DC, Chicago, Boston, Atlanta, Dallas, Houston, Detroit, plus seasonal Seattle and Denver." },
      { q: "What is Air France La Première?", a: "Air France's First Class with private suites, available on select Boeing 777 flights from JFK, LAX, and Miami." },
      { q: "Is Air France part of an alliance?", a: "Yes. Air France is in SkyTeam with Delta, KLM, and Korean Air." },
    ],
    sources: [
      { label: "Air France: baggage", url: "https://www.airfrance.us/US/en/common/guidevoyageur/pratique/bagages-cabine-airfrance.htm" },
      { label: "Air France: US routes", url: "https://www.airfrance.us" },
    ],
  },
  "klm": {
    checked: "2026-12-25",
    hub: "Amsterdam Schiphol (AMS)",
    alliance: "SkyTeam",
    summary:
      "KLM flies from 15 US cities to Amsterdam, with connections throughout Europe and beyond. Amsterdam Schiphol is a compact, efficient hub—connections are easier than Paris CDG. KLM and Air France share Flying Blue miles.",
    usAirports: [
      { code: "JFK", city: "New York", note: "Multiple daily" },
      { code: "LAX", city: "Los Angeles", note: "Daily" },
      { code: "SFO", city: "San Francisco", note: "Daily" },
      { code: "IAH", city: "Houston", note: "Daily" },
      { code: "ATL", city: "Atlanta", note: "Daily" },
      { code: "ORD", city: "Chicago", note: "Daily" },
      { code: "BOS", city: "Boston", note: "Daily" },
      { code: "DTW", city: "Detroit", note: "Daily" },
      { code: "IAD", city: "Washington, DC", note: "Daily" },
      { code: "MIA", city: "Miami", note: "Seasonal" },
      { code: "DEN", city: "Denver", note: "Seasonal" },
      { code: "LAS", city: "Las Vegas", note: "Daily" },
      { code: "PDX", city: "Portland", note: "Daily" },
      { code: "AUS", city: "Austin", note: "Daily" },
      { code: "SLC", city: "Salt Lake City", note: "Daily" },
      { code: "SAN", city: "San Diego", note: "Daily" },
    ],
    usNote:
      "KLM's own flights only. Combined with Air France, the group covers most major US airports to Europe.",
    baggage: [
      { fare: "Economy Light", checked: "No free bag", cabin: "1 bag, 12 kg" },
      { fare: "Economy Standard", checked: "1 bag, 23 kg", cabin: "1 bag, 12 kg" },
      { fare: "Economy Flex", checked: "2 bags, 23 kg each", cabin: "1 bag, 12 kg" },
      { fare: "Premium Comfort", checked: "2 bags, 23 kg each", cabin: "2 bags, 18 kg total" },
      { fare: "Business", checked: "2 bags, 32 kg each", cabin: "2 bags, 18 kg total" },
    ],
    baggageNote:
      "Economy Light has no free checked bag. KLM and Air France share Flying Blue, so status and miles work on both.",
    tips: [
      { title: "Schiphol connections", text: "Amsterdam Schiphol is one of Europe's easiest hubs to connect through. Everything is in one terminal—45 minutes is enough for most connections." },
      { title: "Flying Blue", text: "KLM and Air France share Flying Blue miles. Earn on either, redeem on both plus SkyTeam partners." },
      { title: "Economy Comfort", text: "KLM's Economy Comfort has 4 extra inches of legroom and priority boarding. Worth $100-$150 on transatlantic flights." },
      { title: "Delft Blue houses", text: "KLM gives miniature Delft Blue houses (filled with Dutch gin) to business class passengers. Collectible tradition since 1952." },
    ],
    destinations: ["amsterdam", "paris", "london", "barcelona"],
    extraFaqs: [
      { q: "Does KLM Economy include a checked bag?", a: "Economy Standard and Flex include bags. Economy Light does not include a free checked bag." },
      { q: "Which US cities does KLM fly from?", a: "New York, Los Angeles, San Francisco, Houston, Atlanta, Chicago, Boston, Detroit, Washington DC, Las Vegas, Portland, Austin, Salt Lake City, San Diego, plus seasonal Miami and Denver." },
      { q: "Is KLM part of Air France?", a: "KLM and Air France merged in 2004. They share Flying Blue miles but operate as separate airlines." },
      { q: "What are the Delft Blue houses?", a: "Miniature ceramic houses filled with Dutch gin, given to business class passengers. KLM adds a new design each year." },
    ],
    sources: [
      { label: "KLM: baggage", url: "https://www.klm.us/information/baggage" },
      { label: "KLM: US routes", url: "https://www.klm.us" },
    ],
  },
  "japan-airlines": {

    checked: "2026-12-25",
    hub: "Tokyo Narita (NRT) and Tokyo Haneda (HND)",
    alliance: "oneworld",
    summary:
      "Japan Airlines (JAL) flies from 9 US cities to Tokyo, with connections throughout Asia. Known for exceptional service, good food in all classes, and competitive business class fares. JAL miles are easy to earn through Alaska Airlines.",
    usAirports: [
      { code: "JFK", city: "New York", note: "Daily to Haneda" },
      { code: "LAX", city: "Los Angeles", note: "Multiple daily to Narita and Haneda" },
      { code: "SFO", city: "San Francisco", note: "Daily to Haneda" },
      { code: "ORD", city: "Chicago", note: "Daily to Narita" },
      { code: "DFW", city: "Dallas", note: "Daily to Narita" },
      { code: "SEA", city: "Seattle", note: "Daily to Narita" },
      { code: "BOS", city: "Boston", note: "Daily to Narita" },
      { code: "HNL", city: "Honolulu", note: "Daily" },
      { code: "SAN", city: "San Diego", note: "Daily" },
    ],
    usNote:
      "Haneda (HND) is closer to central Tokyo than Narita (NRT). Check which airport your flight uses.",
    baggage: [
      { fare: "Economy (Y, B, M)", checked: "2 bags, 23 kg each", cabin: "1 bag, 10 kg" },
      { fare: "Economy (other classes)", checked: "2 bags, 23 kg each", cabin: "1 bag, 10 kg" },
      { fare: "Premium Economy", checked: "2 bags, 23 kg each", cabin: "1 bag, 10 kg" },
      { fare: "Business", checked: "3 bags, 32 kg each", cabin: "2 bags, 10 kg each" },
      { fare: "First", checked: "3 bags, 32 kg each", cabin: "2 bags, 10 kg each" },
    ],
    baggageNote:
      "JAL includes 2 checked bags on all economy fares from the US—more generous than most carriers.",
    tips: [
      { title: "Alaska miles on JAL", text: "Alaska Mileage Plan is the best way to earn and redeem miles for JAL. 25,000 Alaska miles = one-way business class to Tokyo from the West Coast." },
      { title: "Haneda vs Narita", text: "Haneda is 30 minutes to central Tokyo. Narita is 60-90 minutes. If your flight goes to Haneda, you'll save time." },
      { title: "JAL Sky Suite", text: "JAL's business class has fully enclosed suites on some 777s and A350s. Check your aircraft type before booking." },
      { title: "Kit Kat flavors", text: "JAL sells Japan-exclusive Kit Kat flavors onboard. Stock up before landing." },
    ],
    destinations: ["tokyo", "singapore"],
    extraFaqs: [
      { q: "Does JAL include checked bags?", a: "Yes. JAL includes 2 checked bags (23 kg each) on all economy fares from the US." },
      { q: "Which US cities does JAL fly from?", a: "New York JFK, Los Angeles, San Francisco, Chicago, Dallas, Seattle, Boston, Honolulu, and San Diego." },
      { q: "What's the difference between Haneda and Narita?", a: "Haneda (HND) is 30 minutes to central Tokyo. Narita (NRT) is 60-90 minutes away." },
      { q: "Can I use Alaska miles on JAL?", a: "Yes. Alaska Mileage Plan is one of the best programs for JAL redemptions, especially business class." },
    ],
    sources: [
      { label: "JAL: baggage", url: "https://www.jal.co.jp/en/inter/baggage/" },
      { label: "JAL: US routes", url: "https://www.jal.co.jp/en/" },
    ],
  },
};

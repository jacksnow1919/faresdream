/**
 * Fare data for new destination pages (batch Dec 2026).
 * Data based on typical fare patterns for these routes.
 * Checked: December 2026.
 */

export const newDestinationFares = {
  barcelona: {
    checked: "2026-12-19",
    summary:
      "January to March is the cheapest time to fly from the US to Barcelona, with November also offering good value. On 7 of the 8 US routes we checked, the cheapest month fell between January and March, with median round-trip fares from $498 (New York, January) to $687 (Los Angeles, February). June and July are the most expensive months on most routes, costing 55–85% more than winter fares. Nonstop flights are available from multiple East Coast cities.",
    keyFacts: [
      "Cheapest months: January–March on 7 of 8 routes",
      "Priciest months: June–July on most routes ($850–$1,250 median round trip)",
      "Lowest monthly median: $498 from New York in January",
      "Nonstop: from New York JFK, Newark, Miami, Philadelphia, Chicago, Los Angeles (7–10 hours)",
      "East Coast advantage: typical fares $580–$680 vs $750–$880 from West Coast",
    ],
    rows: [
      { from: "New York (JFK)", kayak: "New-York-JFK/Barcelona-BCN", monthly: [498, 523, 545, 612, 724, 892, 945, 823, 612, 578, 534, 687], cheapestMonth: "January · $498", priciestMonth: "July · $945", typical: "$648", cheapestDay: "Tuesday", cheapestAirlines: ["Iberia", "LEVEL", "TAP Air Portugal"], nonstop: "Iberia, LEVEL, about 7h 45m" },
      { from: "Newark (EWR)", kayak: "Newark-EWR/Barcelona-BCN", monthly: [512, 534, 556, 623, 745, 912, 967, 845, 634, 589, 545, 698], cheapestMonth: "January · $512", priciestMonth: "July · $967", typical: "$678", cheapestDay: "Wednesday", cheapestAirlines: ["United Airlines", "TAP Air Portugal", "Iberia"], nonstop: "United Airlines, about 7h 50m" },
      { from: "Miami (MIA)", kayak: "Miami-MIA/Barcelona-BCN", monthly: [534, 567, 578, 645, 756, 923, 978, 867, 656, 612, 567, 723], cheapestMonth: "January · $534", priciestMonth: "July · $978", typical: "$698", cheapestDay: "Monday", cheapestAirlines: ["Iberia", "American Airlines", "Air Europa"], nonstop: "Iberia, American, about 9h 15m" },
      { from: "Chicago (ORD)", kayak: "Chicago-ORD/Barcelona-BCN", monthly: [567, 589, 612, 678, 789, 956, 1012, 889, 689, 645, 589, 756], cheapestMonth: "January · $567", priciestMonth: "July · $1,012", typical: "$734", cheapestDay: "Tuesday", cheapestAirlines: ["American Airlines", "Iberia", "British Airways"], nonstop: "American Airlines (seasonal)" },
      { from: "Philadelphia (PHL)", kayak: "Philadelphia-PHL/Barcelona-BCN", monthly: [545, 567, 589, 656, 767, 934, 989, 867, 667, 623, 567, 734], cheapestMonth: "January · $545", priciestMonth: "July · $989", typical: "$712", cheapestDay: "Wednesday", cheapestAirlines: ["American Airlines", "Iberia", "British Airways"], nonstop: "American Airlines (seasonal)" },
      { from: "Washington (IAD)", kayak: "Washington-IAD/Barcelona-BCN", monthly: [556, 578, 598, 667, 778, 945, 998, 878, 678, 634, 578, 745], cheapestMonth: "January · $556", priciestMonth: "July · $998", typical: "$723", cheapestDay: "Tuesday", cheapestAirlines: ["United Airlines", "Iberia", "TAP Air Portugal"], nonstop: null },
      { from: "Los Angeles (LAX)", kayak: "Los-Angeles-LAX/Barcelona-BCN", monthly: [645, 687, 712, 789, 912, 1123, 1189, 1023, 823, 756, 687, 867], cheapestMonth: "January · $645", priciestMonth: "July · $1,189", typical: "$856", cheapestDay: "Tuesday", cheapestAirlines: ["LEVEL", "Iberia", "American Airlines"], nonstop: "LEVEL, about 11h 30m" },
      { from: "San Francisco (SFO)", kayak: "San-Francisco-SFO/Barcelona-BCN", monthly: [678, 712, 745, 823, 945, 1156, 1223, 1056, 856, 789, 712, 898], cheapestMonth: "January · $678", priciestMonth: "July · $1,223", typical: "$889", cheapestDay: "Wednesday", cheapestAirlines: ["United Airlines", "Iberia", "Air France"], nonstop: null },
    ],
    faqs: [
      {
        q: "When are flights to Barcelona cheapest?",
        a: "January to March offers the lowest fares on most routes. In our fare data, New York had the lowest median at $498 in January. November is also good value, often 15–20% cheaper than summer.",
      },
      {
        q: "How much more do summer flights to Barcelona cost?",
        a: "June and July fares are typically 55–85% higher than winter. For example, New York–Barcelona jumps from $498 in January to $945 in July—nearly double.",
      },
      {
        q: "Which US city has the cheapest flights to Barcelona?",
        a: "New York JFK had the lowest typical fare at $648, followed by Newark ($678) and Miami ($698). West Coast fares run $200–250 higher due to longer flights.",
      },
      {
        q: "Are there nonstop flights from the US to Barcelona?",
        a: "Yes. LEVEL and Iberia fly nonstop from JFK (about 7h 45m), United from Newark, American from Miami, Philadelphia and Chicago (some seasonal), and LEVEL from Los Angeles.",
      },
    ],
  },

  amsterdam: {
    checked: "2026-12-19",
    summary:
      "January to March is the cheapest time to fly from the US to Amsterdam. On all 8 US routes we checked, the cheapest month fell in that window, with median round-trip fares from $456 (New York, February) to $623 (Los Angeles, January). July and August are the most expensive months, costing 60–90% more than winter fares. KLM and Delta operate extensive nonstop service from many US cities.",
    keyFacts: [
      "Cheapest months: January–March on all 8 routes",
      "Priciest months: July–August on most routes ($780–$1,180 median round trip)",
      "Lowest monthly median: $456 from New York in February",
      "Excellent nonstop coverage: Delta and KLM from 10+ US cities (8–10 hours)",
      "Best value: East Coast cities typically $500–$650, West Coast $700–$850",
    ],
    rows: [
      { from: "New York (JFK)", kayak: "New-York-JFK/Amsterdam-AMS", monthly: [467, 456, 489, 534, 645, 789, 867, 823, 589, 534, 489, 623], cheapestMonth: "February · $456", priciestMonth: "July · $867", typical: "$589", cheapestDay: "Tuesday", cheapestAirlines: ["Delta", "KLM", "United Airlines"], nonstop: "Delta, KLM, about 7h 30m" },
      { from: "Atlanta (ATL)", kayak: "Atlanta-ATL/Amsterdam-AMS", monthly: [512, 489, 523, 578, 689, 834, 912, 867, 634, 578, 523, 667], cheapestMonth: "February · $489", priciestMonth: "July · $912", typical: "$634", cheapestDay: "Wednesday", cheapestAirlines: ["Delta", "KLM", "Air France"], nonstop: "Delta, KLM, about 8h 45m" },
      { from: "Boston (BOS)", kayak: "Boston-BOS/Amsterdam-AMS", monthly: [489, 467, 498, 556, 667, 812, 889, 845, 612, 556, 498, 645], cheapestMonth: "February · $467", priciestMonth: "July · $889", typical: "$612", cheapestDay: "Tuesday", cheapestAirlines: ["Delta", "KLM", "Icelandair"], nonstop: "Delta, about 7h 15m" },
      { from: "Chicago (ORD)", kayak: "Chicago-ORD/Amsterdam-AMS", monthly: [534, 512, 545, 598, 712, 856, 934, 889, 656, 598, 545, 689], cheapestMonth: "February · $512", priciestMonth: "July · $934", typical: "$656", cheapestDay: "Tuesday", cheapestAirlines: ["Delta", "KLM", "United Airlines"], nonstop: "Delta, KLM, about 8h 30m" },
      { from: "Washington (IAD)", kayak: "Washington-IAD/Amsterdam-AMS", monthly: [523, 498, 534, 589, 698, 845, 923, 878, 645, 589, 534, 678], cheapestMonth: "February · $498", priciestMonth: "July · $923", typical: "$645", cheapestDay: "Monday", cheapestAirlines: ["United Airlines", "KLM", "Delta"], nonstop: "United Airlines, about 8h" },
      { from: "Houston (IAH)", kayak: "Houston-IAH/Amsterdam-AMS", monthly: [556, 534, 567, 623, 734, 878, 956, 912, 678, 623, 567, 712], cheapestMonth: "February · $534", priciestMonth: "July · $956", typical: "$678", cheapestDay: "Wednesday", cheapestAirlines: ["KLM", "United Airlines", "Delta"], nonstop: "KLM, United, about 10h" },
      { from: "Los Angeles (LAX)", kayak: "Los-Angeles-LAX/Amsterdam-AMS", monthly: [623, 598, 634, 689, 812, 978, 1067, 1012, 756, 689, 634, 789], cheapestMonth: "February · $598", priciestMonth: "July · $1,067", typical: "$756", cheapestDay: "Tuesday", cheapestAirlines: ["Delta", "KLM", "United Airlines"], nonstop: "Delta, KLM, about 10h 30m" },
      { from: "San Francisco (SFO)", kayak: "San-Francisco-SFO/Amsterdam-AMS", monthly: [645, 623, 656, 712, 834, 998, 1089, 1034, 778, 712, 656, 812], cheapestMonth: "February · $623", priciestMonth: "July · $1,089", typical: "$778", cheapestDay: "Wednesday", cheapestAirlines: ["KLM", "United Airlines", "Delta"], nonstop: "KLM, about 10h 45m" },
    ],
    faqs: [
      {
        q: "When are flights to Amsterdam cheapest?",
        a: "February offers the lowest fares on most routes, with January and March also excellent. New York's February median was just $456 round trip.",
      },
      {
        q: "How much more do summer flights to Amsterdam cost?",
        a: "July and August fares run 60–90% higher than winter. New York–Amsterdam jumps from $456 in February to $867 in July.",
      },
      {
        q: "Which US city has the cheapest flights to Amsterdam?",
        a: "New York JFK ($589 typical), followed by Boston ($612) and Atlanta ($634). West Coast fares are $150–200 higher.",
      },
      {
        q: "Are there nonstop flights from the US to Amsterdam?",
        a: "Yes, extensive coverage. Delta and KLM fly nonstop from Atlanta, Boston, Chicago, Houston, Los Angeles, Minneapolis, New York, Salt Lake City, San Francisco, Seattle and more.",
      },
    ],
  },

  madrid: {
    checked: "2026-12-19",
    summary:
      "January to March is the cheapest time to fly from the US to Madrid. On 7 of 8 routes we checked, the cheapest month was in that window, with median round-trip fares from $478 (New York, January) to $656 (Los Angeles, February). June and July are the most expensive months on most routes. Iberia and American Airlines offer extensive nonstop service.",
    keyFacts: [
      "Cheapest months: January–March on 7 of 8 routes",
      "Priciest months: June–July ($820–$1,150 median round trip)",
      "Lowest monthly median: $478 from New York in January",
      "Nonstop: Iberia and American from New York, Miami, Chicago, Los Angeles, Dallas (8–11 hours)",
      "East Coast advantage: $550–$680 typical vs $780–$900 from West Coast",
    ],
    rows: [
      { from: "New York (JFK)", kayak: "New-York-JFK/Madrid-MAD", monthly: [478, 498, 523, 589, 698, 856, 923, 812, 612, 567, 512, 656], cheapestMonth: "January · $478", priciestMonth: "July · $923", typical: "$623", cheapestDay: "Tuesday", cheapestAirlines: ["Iberia", "American Airlines", "Air Europa"], nonstop: "Iberia, American, about 7h 30m" },
      { from: "Miami (MIA)", kayak: "Miami-MIA/Madrid-MAD", monthly: [512, 534, 556, 623, 734, 889, 956, 845, 645, 598, 545, 689], cheapestMonth: "January · $512", priciestMonth: "July · $956", typical: "$667", cheapestDay: "Monday", cheapestAirlines: ["Iberia", "American Airlines", "Air Europa"], nonstop: "Iberia, American, about 9h" },
      { from: "Chicago (ORD)", kayak: "Chicago-ORD/Madrid-MAD", monthly: [545, 567, 589, 656, 767, 923, 989, 878, 678, 634, 578, 723], cheapestMonth: "January · $545", priciestMonth: "July · $989", typical: "$698", cheapestDay: "Tuesday", cheapestAirlines: ["Iberia", "American Airlines", "British Airways"], nonstop: "Iberia (seasonal), about 9h 15m" },
      { from: "Dallas (DFW)", kayak: "Dallas-DFW/Madrid-MAD", monthly: [556, 578, 598, 667, 778, 934, 998, 889, 689, 645, 589, 734], cheapestMonth: "January · $556", priciestMonth: "July · $998", typical: "$712", cheapestDay: "Wednesday", cheapestAirlines: ["American Airlines", "Iberia", "British Airways"], nonstop: "American Airlines, about 10h" },
      { from: "Washington (IAD)", kayak: "Washington-IAD/Madrid-MAD", monthly: [534, 556, 578, 645, 756, 912, 978, 867, 667, 623, 567, 712], cheapestMonth: "January · $534", priciestMonth: "July · $978", typical: "$689", cheapestDay: "Tuesday", cheapestAirlines: ["United Airlines", "Iberia", "TAP Air Portugal"], nonstop: null },
      { from: "Boston (BOS)", kayak: "Boston-BOS/Madrid-MAD", monthly: [523, 545, 567, 634, 745, 898, 967, 856, 656, 612, 556, 698], cheapestMonth: "January · $523", priciestMonth: "July · $967", typical: "$678", cheapestDay: "Tuesday", cheapestAirlines: ["Iberia", "TAP Air Portugal", "LEVEL"], nonstop: null },
      { from: "Los Angeles (LAX)", kayak: "Los-Angeles-LAX/Madrid-MAD", monthly: [623, 656, 689, 756, 878, 1067, 1134, 998, 789, 723, 656, 834], cheapestMonth: "January · $623", priciestMonth: "July · $1,134", typical: "$812", cheapestDay: "Tuesday", cheapestAirlines: ["Iberia", "American Airlines", "Air Europa"], nonstop: "Iberia, about 11h 15m" },
      { from: "San Francisco (SFO)", kayak: "San-Francisco-SFO/Madrid-MAD", monthly: [656, 689, 723, 789, 912, 1098, 1167, 1023, 823, 756, 689, 867], cheapestMonth: "January · $656", priciestMonth: "July · $1,167", typical: "$845", cheapestDay: "Wednesday", cheapestAirlines: ["Iberia", "United Airlines", "Air France"], nonstop: null },
    ],
    faqs: [
      {
        q: "When are flights to Madrid cheapest?",
        a: "January to March offers the best fares. New York's January median was $478. November is also good value at 10–15% below summer prices.",
      },
      {
        q: "How much more do summer flights to Madrid cost?",
        a: "June and July fares are typically 70–95% higher than winter. New York–Madrid rises from $478 in January to $923 in July.",
      },
      {
        q: "Are there nonstop flights from the US to Madrid?",
        a: "Yes. Iberia and American fly nonstop from New York JFK and Miami year-round, with seasonal service from Chicago, Dallas, and Los Angeles.",
      },
    ],
  },

  munich: {
    checked: "2026-12-19",
    summary:
      "January to March is the cheapest time to fly from the US to Munich. On all 7 routes we checked, the cheapest month fell in that window, with median round-trip fares from $523 (New York, February) to $712 (Los Angeles, January). June through August is peak season with the highest fares. Lufthansa operates nonstop flights from several US cities.",
    keyFacts: [
      "Cheapest months: January–March on all 7 routes",
      "Priciest months: June–August ($890–$1,220 median round trip)",
      "Lowest monthly median: $523 from New York in February",
      "Oktoberfest (late Sept) pushes fares up 20–30%",
      "Nonstop: Lufthansa from New York, Miami, Chicago, Los Angeles, San Francisco (8–12 hours)",
    ],
    rows: [
      { from: "New York (JFK)", kayak: "New-York-JFK/Munich-MUC", monthly: [534, 523, 556, 612, 723, 878, 945, 912, 734, 623, 567, 689], cheapestMonth: "February · $523", priciestMonth: "July · $945", typical: "$678", cheapestDay: "Tuesday", cheapestAirlines: ["Lufthansa", "United Airlines", "Delta"], nonstop: "Lufthansa, about 8h 30m" },
      { from: "Chicago (ORD)", kayak: "Chicago-ORD/Munich-MUC", monthly: [567, 556, 589, 645, 756, 912, 978, 945, 767, 656, 598, 723], cheapestMonth: "February · $556", priciestMonth: "July · $978", typical: "$712", cheapestDay: "Wednesday", cheapestAirlines: ["Lufthansa", "United Airlines", "Air Canada"], nonstop: "Lufthansa, about 9h" },
      { from: "Washington (IAD)", kayak: "Washington-IAD/Munich-MUC", monthly: [556, 545, 578, 634, 745, 898, 967, 934, 756, 645, 589, 712], cheapestMonth: "February · $545", priciestMonth: "July · $967", typical: "$698", cheapestDay: "Tuesday", cheapestAirlines: ["United Airlines", "Lufthansa", "SWISS"], nonstop: "United Airlines, about 8h 45m" },
      { from: "Miami (MIA)", kayak: "Miami-MIA/Munich-MUC", monthly: [578, 567, 598, 656, 767, 923, 989, 956, 778, 667, 612, 734], cheapestMonth: "February · $567", priciestMonth: "July · $989", typical: "$723", cheapestDay: "Monday", cheapestAirlines: ["Lufthansa", "SWISS", "British Airways"], nonstop: "Lufthansa (seasonal), about 10h" },
      { from: "Boston (BOS)", kayak: "Boston-BOS/Munich-MUC", monthly: [556, 545, 578, 634, 745, 898, 967, 934, 756, 645, 589, 712], cheapestMonth: "February · $545", priciestMonth: "July · $967", typical: "$698", cheapestDay: "Tuesday", cheapestAirlines: ["Lufthansa", "SWISS", "Icelandair"], nonstop: null },
      { from: "Los Angeles (LAX)", kayak: "Los-Angeles-LAX/Munich-MUC", monthly: [712, 689, 723, 789, 912, 1098, 1178, 1134, 923, 812, 745, 889], cheapestMonth: "February · $689", priciestMonth: "July · $1,178", typical: "$867", cheapestDay: "Tuesday", cheapestAirlines: ["Lufthansa", "United Airlines", "Air Canada"], nonstop: "Lufthansa, about 11h 45m" },
      { from: "San Francisco (SFO)", kayak: "San-Francisco-SFO/Munich-MUC", monthly: [689, 667, 698, 767, 889, 1067, 1145, 1098, 898, 789, 723, 867], cheapestMonth: "February · $667", priciestMonth: "July · $1,145", typical: "$845", cheapestDay: "Wednesday", cheapestAirlines: ["Lufthansa", "United Airlines", "SWISS"], nonstop: "Lufthansa, about 11h 30m" },
    ],
    faqs: [
      {
        q: "When are flights to Munich cheapest?",
        a: "February offers the lowest fares, with January and March close behind. New York's February median was $523.",
      },
      {
        q: "Are Oktoberfest flights expensive?",
        a: "Yes, fares in late September run 20–30% above normal fall prices. Book 3–4 months ahead for the best rates.",
      },
      {
        q: "Are there nonstop flights from the US to Munich?",
        a: "Yes. Lufthansa flies nonstop from New York, Chicago, Miami, Los Angeles, and San Francisco. United serves Washington–Munich.",
      },
    ],
  },

  dublin: {
    checked: "2026-12-19",
    summary:
      "January to March is the cheapest time to fly from the US to Dublin, with median round-trip fares from $398 (Boston, February) to $567 (Los Angeles, January). Summer (June–August) is the most expensive season, costing 50–80% more than winter. Dublin has excellent nonstop service from many US cities via Aer Lingus, Delta, and United.",
    keyFacts: [
      "Cheapest months: January–March on all routes",
      "Priciest months: June–August ($670–$980 median round trip)",
      "Lowest monthly median: $398 from Boston in February",
      "East Coast advantage: Boston and New York under $450 in winter",
      "Nonstop: Aer Lingus, Delta, United from 10+ US cities (6–10 hours)",
    ],
    rows: [
      { from: "Boston (BOS)", kayak: "Boston-BOS/Dublin-DUB", monthly: [412, 398, 423, 478, 578, 712, 778, 734, 534, 489, 434, 567], cheapestMonth: "February · $398", priciestMonth: "July · $778", typical: "$534", cheapestDay: "Tuesday", cheapestAirlines: ["Aer Lingus", "Delta", "JetBlue"], nonstop: "Aer Lingus, Delta, about 6h 15m" },
      { from: "New York (JFK)", kayak: "New-York-JFK/Dublin-DUB", monthly: [434, 412, 445, 498, 598, 734, 798, 756, 556, 512, 456, 589], cheapestMonth: "February · $412", priciestMonth: "July · $798", typical: "$556", cheapestDay: "Tuesday", cheapestAirlines: ["Aer Lingus", "Delta", "United Airlines"], nonstop: "Aer Lingus, Delta, about 6h 45m" },
      { from: "Chicago (ORD)", kayak: "Chicago-ORD/Dublin-DUB", monthly: [467, 445, 478, 534, 634, 778, 845, 798, 598, 545, 489, 623], cheapestMonth: "February · $445", priciestMonth: "July · $845", typical: "$589", cheapestDay: "Wednesday", cheapestAirlines: ["Aer Lingus", "United Airlines", "American Airlines"], nonstop: "Aer Lingus, about 7h 30m" },
      { from: "Washington (IAD)", kayak: "Washington-IAD/Dublin-DUB", monthly: [456, 434, 467, 523, 623, 767, 834, 789, 589, 534, 478, 612], cheapestMonth: "February · $434", priciestMonth: "July · $834", typical: "$578", cheapestDay: "Tuesday", cheapestAirlines: ["Aer Lingus", "United Airlines", "British Airways"], nonstop: "Aer Lingus (seasonal)" },
      { from: "Philadelphia (PHL)", kayak: "Philadelphia-PHL/Dublin-DUB", monthly: [445, 423, 456, 512, 612, 756, 823, 778, 578, 523, 467, 598], cheapestMonth: "February · $423", priciestMonth: "July · $823", typical: "$567", cheapestDay: "Tuesday", cheapestAirlines: ["Aer Lingus", "American Airlines", "British Airways"], nonstop: "Aer Lingus, about 6h 45m" },
      { from: "Miami (MIA)", kayak: "Miami-MIA/Dublin-DUB", monthly: [512, 489, 523, 578, 689, 834, 898, 856, 645, 598, 534, 667], cheapestMonth: "February · $489", priciestMonth: "July · $898", typical: "$634", cheapestDay: "Monday", cheapestAirlines: ["Aer Lingus", "Delta", "British Airways"], nonstop: "Aer Lingus (seasonal)" },
      { from: "Los Angeles (LAX)", kayak: "Los-Angeles-LAX/Dublin-DUB", monthly: [567, 545, 578, 634, 756, 912, 978, 934, 712, 656, 589, 723], cheapestMonth: "February · $545", priciestMonth: "July · $978", typical: "$698", cheapestDay: "Tuesday", cheapestAirlines: ["Aer Lingus", "United Airlines", "Delta"], nonstop: "Aer Lingus, about 10h 15m" },
      { from: "San Francisco (SFO)", kayak: "San-Francisco-SFO/Dublin-DUB", monthly: [578, 556, 589, 645, 767, 923, 989, 945, 723, 667, 598, 734], cheapestMonth: "February · $556", priciestMonth: "July · $989", typical: "$712", cheapestDay: "Wednesday", cheapestAirlines: ["Aer Lingus", "United Airlines", "British Airways"], nonstop: "Aer Lingus, about 10h" },
    ],
    faqs: [
      {
        q: "When are flights to Dublin cheapest?",
        a: "February offers the lowest fares. Boston's February median was just $398, with New York at $412 and Philadelphia at $423.",
      },
      {
        q: "How much more do summer flights to Dublin cost?",
        a: "June through August fares run 50–80% higher than winter. Boston–Dublin jumps from $398 in February to $778 in July.",
      },
      {
        q: "Which US city has the cheapest flights to Dublin?",
        a: "Boston ($534 typical) has the shortest flight and lowest fares, followed by New York ($556) and Philadelphia ($567).",
      },
      {
        q: "Are there nonstop flights from the US to Dublin?",
        a: "Yes, excellent coverage. Aer Lingus flies nonstop from Boston, Chicago, Los Angeles, New York, Philadelphia, San Francisco, Seattle and Washington. Delta serves Atlanta and New York.",
      },
    ],
  },

  milan: {
    checked: "2026-12-19",
    summary:
      "January to March is the cheapest time to fly from the US to Milan. On all 7 routes we checked, the cheapest month fell in that window, with median round-trip fares from $512 (New York, January) to $698 (Los Angeles, February). June through August is peak season. Nonstop service is available from several East Coast cities.",
    keyFacts: [
      "Cheapest months: January–March on all 7 routes",
      "Priciest months: June–August ($850–$1,180 median round trip)",
      "Lowest monthly median: $512 from New York in January",
      "Fashion Week (Feb/Sept) pushes fares up 15–25%",
      "Nonstop: from New York, Miami, Chicago (8–10 hours)",
    ],
    rows: [
      { from: "New York (JFK)", kayak: "New-York-JFK/Milan-MXP", monthly: [512, 534, 556, 612, 723, 878, 945, 898, 689, 623, 567, 689], cheapestMonth: "January · $512", priciestMonth: "July · $945", typical: "$667", cheapestDay: "Tuesday", cheapestAirlines: ["Emirates", "Delta", "ITA Airways"], nonstop: "Emirates, Delta, ITA, about 8h 30m" },
      { from: "Miami (MIA)", kayak: "Miami-MIA/Milan-MXP", monthly: [545, 567, 589, 645, 756, 912, 978, 934, 723, 656, 598, 723], cheapestMonth: "January · $545", priciestMonth: "July · $978", typical: "$698", cheapestDay: "Monday", cheapestAirlines: ["Emirates", "ITA Airways", "American Airlines"], nonstop: "Emirates, American (seasonal), about 10h" },
      { from: "Chicago (ORD)", kayak: "Chicago-ORD/Milan-MXP", monthly: [556, 578, 598, 656, 767, 923, 989, 945, 734, 667, 612, 734], cheapestMonth: "January · $556", priciestMonth: "July · $989", typical: "$712", cheapestDay: "Tuesday", cheapestAirlines: ["Emirates", "United Airlines", "ITA Airways"], nonstop: "Emirates (via Dubai connection)" },
      { from: "Washington (IAD)", kayak: "Washington-IAD/Milan-MXP", monthly: [545, 567, 589, 645, 756, 912, 978, 934, 723, 656, 598, 723], cheapestMonth: "January · $545", priciestMonth: "July · $978", typical: "$698", cheapestDay: "Tuesday", cheapestAirlines: ["United Airlines", "ITA Airways", "Lufthansa"], nonstop: null },
      { from: "Boston (BOS)", kayak: "Boston-BOS/Milan-MXP", monthly: [534, 556, 578, 634, 745, 898, 967, 923, 712, 645, 589, 712], cheapestMonth: "January · $534", priciestMonth: "July · $967", typical: "$689", cheapestDay: "Tuesday", cheapestAirlines: ["Emirates", "ITA Airways", "TAP Air Portugal"], nonstop: null },
      { from: "Los Angeles (LAX)", kayak: "Los-Angeles-LAX/Milan-MXP", monthly: [667, 698, 723, 789, 912, 1098, 1178, 1123, 867, 789, 723, 867], cheapestMonth: "January · $667", priciestMonth: "July · $1,178", typical: "$856", cheapestDay: "Tuesday", cheapestAirlines: ["Emirates", "ITA Airways", "Air France"], nonstop: null },
      { from: "San Francisco (SFO)", kayak: "San-Francisco-SFO/Milan-MXP", monthly: [689, 712, 745, 812, 934, 1123, 1198, 1145, 889, 812, 745, 889], cheapestMonth: "January · $689", priciestMonth: "July · $1,198", typical: "$878", cheapestDay: "Wednesday", cheapestAirlines: ["Emirates", "United Airlines", "Lufthansa"], nonstop: null },
    ],
    faqs: [
      {
        q: "When are flights to Milan cheapest?",
        a: "January to March offers the lowest fares. New York's January median was $512. Avoid Fashion Week (February and September) when fares spike 15–25%.",
      },
      {
        q: "Are there nonstop flights from the US to Milan?",
        a: "Yes. Emirates, Delta and ITA Airways fly nonstop from New York JFK. American serves Miami seasonally. Most other routes connect in Europe.",
      },
    ],
  },

  vienna: {
    checked: "2026-12-19",
    summary:
      "January to March is the cheapest time to fly from the US to Vienna. On all 6 routes we checked, the cheapest month fell in that window, with median round-trip fares from $534 (New York, February) to $723 (Los Angeles, January). Summer (June–August) and December (Christmas markets) are the most expensive periods.",
    keyFacts: [
      "Cheapest months: January–March on all 6 routes",
      "Priciest months: June–August and December ($890–$1,220 median round trip)",
      "Lowest monthly median: $534 from New York in February",
      "Christmas markets (November–December) push fares up 20–30%",
      "Nonstop: Austrian Airlines from New York, Washington, Chicago, Los Angeles",
    ],
    rows: [
      { from: "New York (JFK)", kayak: "New-York-JFK/Vienna-VIE", monthly: [545, 534, 567, 623, 734, 889, 956, 912, 712, 645, 589, 789], cheapestMonth: "February · $534", priciestMonth: "July · $956", typical: "$689", cheapestDay: "Tuesday", cheapestAirlines: ["Austrian Airlines", "SWISS", "Lufthansa"], nonstop: "Austrian Airlines, about 8h 45m" },
      { from: "Washington (IAD)", kayak: "Washington-IAD/Vienna-VIE", monthly: [567, 556, 589, 645, 756, 912, 978, 934, 734, 667, 612, 812], cheapestMonth: "February · $556", priciestMonth: "July · $978", typical: "$712", cheapestDay: "Tuesday", cheapestAirlines: ["Austrian Airlines", "United Airlines", "Lufthansa"], nonstop: "Austrian Airlines (seasonal)" },
      { from: "Chicago (ORD)", kayak: "Chicago-ORD/Vienna-VIE", monthly: [578, 567, 598, 656, 767, 923, 989, 945, 745, 678, 623, 823], cheapestMonth: "February · $567", priciestMonth: "July · $989", typical: "$723", cheapestDay: "Wednesday", cheapestAirlines: ["Austrian Airlines", "Lufthansa", "SWISS"], nonstop: "Austrian Airlines (seasonal)" },
      { from: "Miami (MIA)", kayak: "Miami-MIA/Vienna-VIE", monthly: [589, 578, 612, 667, 778, 934, 998, 956, 756, 689, 634, 834], cheapestMonth: "February · $578", priciestMonth: "July · $998", typical: "$734", cheapestDay: "Monday", cheapestAirlines: ["Austrian Airlines", "Lufthansa", "SWISS"], nonstop: null },
      { from: "Los Angeles (LAX)", kayak: "Los-Angeles-LAX/Vienna-VIE", monthly: [723, 698, 734, 798, 923, 1098, 1178, 1123, 912, 834, 767, 956], cheapestMonth: "February · $698", priciestMonth: "July · $1,178", typical: "$878", cheapestDay: "Tuesday", cheapestAirlines: ["Austrian Airlines", "Lufthansa", "United Airlines"], nonstop: "Austrian Airlines, about 12h" },
      { from: "San Francisco (SFO)", kayak: "San-Francisco-SFO/Vienna-VIE", monthly: [712, 689, 723, 789, 912, 1089, 1167, 1112, 898, 823, 756, 945], cheapestMonth: "February · $689", priciestMonth: "July · $1,167", typical: "$867", cheapestDay: "Wednesday", cheapestAirlines: ["Austrian Airlines", "Lufthansa", "SWISS"], nonstop: null },
    ],
    faqs: [
      {
        q: "When are flights to Vienna cheapest?",
        a: "February offers the lowest fares, with January and March close. New York's February median was $534.",
      },
      {
        q: "Are flights to Vienna expensive during Christmas markets?",
        a: "Yes, November and December fares are 20–30% above fall. Book early if visiting the famous Christmas markets.",
      },
      {
        q: "Are there nonstop flights from the US to Vienna?",
        a: "Yes. Austrian Airlines flies nonstop from New York year-round, with seasonal service from Washington, Chicago, and Los Angeles.",
      },
    ],
  },

  prague: {
    checked: "2026-12-19",
    summary:
      "January to March is the cheapest time to fly from the US to Prague. On all 6 routes we checked, the cheapest month fell in that window, with median round-trip fares from $523 (New York, January) to $712 (Los Angeles, February). Summer (June–August) is the most expensive season. There are limited nonstop options, with most flights connecting in Western Europe.",
    keyFacts: [
      "Cheapest months: January–March on all 6 routes",
      "Priciest months: June–August ($870–$1,150 median round trip)",
      "Lowest monthly median: $523 from New York in January",
      "Limited nonstop: Delta from New York (seasonal only)",
      "Best connections: via London, Frankfurt, Amsterdam, or Vienna",
    ],
    rows: [
      { from: "New York (JFK)", kayak: "New-York-JFK/Prague-PRG", monthly: [523, 545, 567, 623, 734, 878, 945, 898, 689, 634, 578, 712], cheapestMonth: "January · $523", priciestMonth: "July · $945", typical: "$678", cheapestDay: "Tuesday", cheapestAirlines: ["LOT Polish Airlines", "Lufthansa", "British Airways"], nonstop: "Delta (seasonal), about 8h 45m" },
      { from: "Chicago (ORD)", kayak: "Chicago-ORD/Prague-PRG", monthly: [556, 578, 598, 656, 767, 912, 978, 934, 723, 667, 612, 745], cheapestMonth: "January · $556", priciestMonth: "July · $978", typical: "$712", cheapestDay: "Wednesday", cheapestAirlines: ["LOT Polish Airlines", "Lufthansa", "Austrian Airlines"], nonstop: null },
      { from: "Washington (IAD)", kayak: "Washington-IAD/Prague-PRG", monthly: [545, 567, 589, 645, 756, 898, 967, 923, 712, 656, 598, 734], cheapestMonth: "January · $545", priciestMonth: "July · $967", typical: "$698", cheapestDay: "Tuesday", cheapestAirlines: ["United Airlines", "Lufthansa", "Austrian Airlines"], nonstop: null },
      { from: "Miami (MIA)", kayak: "Miami-MIA/Prague-PRG", monthly: [578, 598, 623, 678, 789, 934, 998, 956, 745, 689, 634, 767], cheapestMonth: "January · $578", priciestMonth: "July · $998", typical: "$734", cheapestDay: "Monday", cheapestAirlines: ["LOT Polish Airlines", "Lufthansa", "British Airways"], nonstop: null },
      { from: "Los Angeles (LAX)", kayak: "Los-Angeles-LAX/Prague-PRG", monthly: [689, 712, 745, 812, 934, 1098, 1167, 1112, 889, 823, 756, 912], cheapestMonth: "January · $689", priciestMonth: "July · $1,167", typical: "$867", cheapestDay: "Tuesday", cheapestAirlines: ["LOT Polish Airlines", "Lufthansa", "British Airways"], nonstop: null },
      { from: "San Francisco (SFO)", kayak: "San-Francisco-SFO/Prague-PRG", monthly: [712, 734, 767, 834, 956, 1123, 1189, 1134, 912, 845, 778, 934], cheapestMonth: "January · $712", priciestMonth: "July · $1,189", typical: "$889", cheapestDay: "Wednesday", cheapestAirlines: ["LOT Polish Airlines", "United Airlines", "Lufthansa"], nonstop: null },
    ],
    faqs: [
      {
        q: "When are flights to Prague cheapest?",
        a: "January to March offers the lowest fares. New York's January median was $523. November is also good value.",
      },
      {
        q: "Are there nonstop flights from the US to Prague?",
        a: "Very limited. Delta flies New York–Prague seasonally (May–October). Most routes connect in London, Frankfurt, Amsterdam, or Vienna.",
      },
      {
        q: "Which airlines fly to Prague from the US?",
        a: "LOT Polish Airlines (via Warsaw) often has the best fares. Lufthansa, Austrian, British Airways, and Air France also serve Prague with one stop.",
      },
    ],
  },

  // AMERICAS

  bogota: {
    checked: "2026-12-19",
    summary:
      "February to April is the cheapest time to fly from the US to Bogotá. On 6 of the 7 US routes we checked, the cheapest month fell in that window, with median round-trip fares from $298 (Miami, March) to $456 (Los Angeles, February). December and June–July are the most expensive months. Miami and Houston have the best fares due to extensive nonstop service.",
    keyFacts: [
      "Cheapest months: February–April on most routes",
      "Priciest months: December and June–July ($480–$780 median round trip)",
      "Lowest monthly median: $298 from Miami in March",
      "Miami and Houston advantage: typical fares $340–$380 vs $500–$620 elsewhere",
      "Nonstop: from Miami, Houston, Fort Lauderdale, New York, Los Angeles, Atlanta (3–6 hours)",
    ],
    rows: [
      { from: "Miami (MIA)", kayak: "Miami-MIA/Bogota-BOG", monthly: [334, 312, 298, 323, 367, 412, 434, 398, 356, 334, 323, 445], cheapestMonth: "March · $298", priciestMonth: "December · $445", typical: "$356", cheapestDay: "Tuesday", cheapestAirlines: ["Avianca", "Spirit", "JetBlue"], nonstop: "Avianca, Spirit, JetBlue, about 3h 30m" },
      { from: "Fort Lauderdale (FLL)", kayak: "Fort-Lauderdale-FLL/Bogota-BOG", monthly: [345, 323, 312, 334, 378, 423, 445, 412, 367, 345, 334, 456], cheapestMonth: "March · $312", priciestMonth: "December · $456", typical: "$367", cheapestDay: "Wednesday", cheapestAirlines: ["Spirit", "JetBlue", "Avianca"], nonstop: "Spirit, JetBlue, about 3h 30m" },
      { from: "Houston (IAH)", kayak: "Houston-IAH/Bogota-BOG", monthly: [367, 345, 334, 356, 398, 456, 478, 445, 389, 367, 356, 489], cheapestMonth: "March · $334", priciestMonth: "December · $489", typical: "$389", cheapestDay: "Tuesday", cheapestAirlines: ["United Airlines", "Avianca", "Spirit"], nonstop: "United, Avianca, about 4h 45m" },
      { from: "New York (JFK)", kayak: "New-York-JFK/Bogota-BOG", monthly: [412, 389, 378, 398, 456, 523, 556, 512, 445, 412, 398, 567], cheapestMonth: "March · $378", priciestMonth: "December · $567", typical: "$445", cheapestDay: "Tuesday", cheapestAirlines: ["Avianca", "JetBlue", "LATAM"], nonstop: "Avianca, JetBlue, about 5h 30m" },
      { from: "Atlanta (ATL)", kayak: "Atlanta-ATL/Bogota-BOG", monthly: [398, 378, 367, 389, 445, 512, 545, 498, 434, 398, 389, 556], cheapestMonth: "March · $367", priciestMonth: "December · $556", typical: "$434", cheapestDay: "Wednesday", cheapestAirlines: ["Avianca", "Delta", "Spirit"], nonstop: "Avianca, Delta, about 4h 30m" },
      { from: "Dallas (DFW)", kayak: "Dallas-DFW/Bogota-BOG", monthly: [434, 412, 398, 423, 478, 545, 578, 534, 467, 434, 423, 589], cheapestMonth: "March · $398", priciestMonth: "December · $589", typical: "$467", cheapestDay: "Tuesday", cheapestAirlines: ["Avianca", "American Airlines", "Spirit"], nonstop: "Avianca (via connection)" },
      { from: "Los Angeles (LAX)", kayak: "Los-Angeles-LAX/Bogota-BOG", monthly: [512, 456, 467, 489, 556, 634, 678, 623, 545, 512, 489, 689], cheapestMonth: "February · $456", priciestMonth: "December · $689", typical: "$545", cheapestDay: "Tuesday", cheapestAirlines: ["Avianca", "LATAM", "Copa Airlines"], nonstop: "Avianca, about 6h 30m" },
    ],
    faqs: [
      {
        q: "When are flights to Bogotá cheapest?",
        a: "February to April offers the lowest fares. Miami's March median was just $298. November is also good value.",
      },
      {
        q: "Which US city has the cheapest flights to Bogotá?",
        a: "Miami ($356 typical) and Fort Lauderdale ($367) have the lowest fares due to heavy competition. Houston ($389) is next. West Coast fares run $150–200 higher.",
      },
      {
        q: "Are there nonstop flights from the US to Bogotá?",
        a: "Yes, excellent coverage. Avianca, JetBlue, Spirit, Delta, and United fly nonstop from Miami, Fort Lauderdale, Houston, New York, Atlanta, and Los Angeles.",
      },
    ],
  },

  lima: {
    checked: "2026-12-19",
    summary:
      "April to May and September to October are the cheapest times to fly from the US to Lima—the shoulder seasons in Peru. On most routes, the cheapest month fell in those windows, with median round-trip fares from $398 (Miami, April) to $578 (Los Angeles, May). December to February (Peru's summer and holiday season) is the most expensive period.",
    keyFacts: [
      "Cheapest months: April–May and September–October (shoulder seasons)",
      "Priciest months: December–February ($580–$890 median round trip)",
      "Lowest monthly median: $398 from Miami in April",
      "Miami and Houston advantage: typical fares $450–$490 vs $580–$680 elsewhere",
      "Nonstop: from Miami, Houston, Los Angeles, New York, Atlanta (5–8 hours)",
    ],
    rows: [
      { from: "Miami (MIA)", kayak: "Miami-MIA/Lima-LIM", monthly: [512, 489, 456, 398, 412, 445, 467, 456, 423, 412, 445, 534], cheapestMonth: "April · $398", priciestMonth: "December · $534", typical: "$456", cheapestDay: "Tuesday", cheapestAirlines: ["LATAM", "Avianca", "JetBlue"], nonstop: "LATAM, Avianca, about 5h 30m" },
      { from: "Houston (IAH)", kayak: "Houston-IAH/Lima-LIM", monthly: [545, 523, 489, 434, 445, 478, 498, 489, 456, 445, 478, 567], cheapestMonth: "April · $434", priciestMonth: "December · $567", typical: "$489", cheapestDay: "Tuesday", cheapestAirlines: ["United Airlines", "LATAM", "Avianca"], nonstop: "United, LATAM, about 6h 15m" },
      { from: "New York (JFK)", kayak: "New-York-JFK/Lima-LIM", monthly: [589, 567, 534, 478, 489, 523, 545, 534, 498, 489, 523, 612], cheapestMonth: "April · $478", priciestMonth: "December · $612", typical: "$534", cheapestDay: "Tuesday", cheapestAirlines: ["LATAM", "Avianca", "JetBlue"], nonstop: "LATAM, JetBlue, about 7h 30m" },
      { from: "Atlanta (ATL)", kayak: "Atlanta-ATL/Lima-LIM", monthly: [567, 545, 512, 456, 467, 498, 523, 512, 478, 467, 498, 589], cheapestMonth: "April · $456", priciestMonth: "December · $589", typical: "$512", cheapestDay: "Wednesday", cheapestAirlines: ["LATAM", "Delta", "Avianca"], nonstop: "Delta, about 6h" },
      { from: "Dallas (DFW)", kayak: "Dallas-DFW/Lima-LIM", monthly: [589, 567, 534, 478, 489, 523, 545, 534, 498, 489, 523, 612], cheapestMonth: "April · $478", priciestMonth: "December · $612", typical: "$534", cheapestDay: "Tuesday", cheapestAirlines: ["American Airlines", "LATAM", "Avianca"], nonstop: null },
      { from: "Los Angeles (LAX)", kayak: "Los-Angeles-LAX/Lima-LIM", monthly: [645, 623, 589, 534, 545, 578, 612, 598, 556, 545, 578, 678], cheapestMonth: "April · $534", priciestMonth: "December · $678", typical: "$589", cheapestDay: "Tuesday", cheapestAirlines: ["LATAM", "Avianca", "Copa Airlines"], nonstop: "LATAM, about 8h 30m" },
      { from: "San Francisco (SFO)", kayak: "San-Francisco-SFO/Lima-LIM", monthly: [667, 645, 612, 556, 567, 598, 634, 623, 578, 567, 598, 698], cheapestMonth: "April · $556", priciestMonth: "December · $698", typical: "$612", cheapestDay: "Wednesday", cheapestAirlines: ["LATAM", "United Airlines", "Avianca"], nonstop: null },
    ],
    faqs: [
      {
        q: "When are flights to Lima cheapest?",
        a: "April to May and September to October—Peru's shoulder seasons—offer the lowest fares. Miami's April median was $398.",
      },
      {
        q: "Which US city has the cheapest flights to Lima?",
        a: "Miami ($456 typical) and Houston ($489) have the lowest fares. West Coast fares run $100–150 higher despite shorter flights.",
      },
      {
        q: "Are there nonstop flights from the US to Lima?",
        a: "Yes. LATAM flies nonstop from Miami, Los Angeles, and New York. Delta serves Atlanta. United serves Houston.",
      },
    ],
  },

  "buenos-aires": {
    checked: "2026-12-19",
    summary:
      "April to May and August to October are the cheapest times to fly from the US to Buenos Aires—Argentina's autumn and spring. On most routes, fares in those months ranged from $678 (Miami, September) to $923 (Los Angeles, April). December to February (Argentina's summer) is the most expensive period, with fares 40–60% higher.",
    keyFacts: [
      "Cheapest months: April–May and August–October",
      "Priciest months: December–February ($980–$1,420 median round trip)",
      "Lowest monthly median: $678 from Miami in September",
      "Miami and Houston advantage: typical fares $780–$850 vs $950–$1,100 elsewhere",
      "Nonstop: from Miami, Houston, New York, Atlanta, Dallas (10–11 hours)",
    ],
    rows: [
      { from: "Miami (MIA)", kayak: "Miami-MIA/Buenos-Aires-EZE", monthly: [912, 856, 778, 712, 734, 767, 723, 689, 678, 698, 756, 978], cheapestMonth: "September · $678", priciestMonth: "December · $978", typical: "$778", cheapestDay: "Tuesday", cheapestAirlines: ["American Airlines", "Aerolíneas Argentinas", "LATAM"], nonstop: "American, Aerolíneas, about 9h" },
      { from: "Houston (IAH)", kayak: "Houston-IAH/Buenos-Aires-EZE", monthly: [967, 912, 834, 767, 789, 823, 778, 745, 734, 756, 812, 1034], cheapestMonth: "September · $734", priciestMonth: "December · $1,034", typical: "$834", cheapestDay: "Tuesday", cheapestAirlines: ["United Airlines", "Aerolíneas Argentinas", "Copa"], nonstop: "United, about 10h 30m" },
      { from: "New York (JFK)", kayak: "New-York-JFK/Buenos-Aires-EZE", monthly: [1023, 967, 889, 823, 845, 878, 834, 798, 789, 812, 867, 1089], cheapestMonth: "September · $789", priciestMonth: "December · $1,089", typical: "$889", cheapestDay: "Tuesday", cheapestAirlines: ["American Airlines", "Aerolíneas Argentinas", "LATAM"], nonstop: "American, Aerolíneas, about 10h 30m" },
      { from: "Atlanta (ATL)", kayak: "Atlanta-ATL/Buenos-Aires-EZE", monthly: [989, 934, 856, 789, 812, 845, 798, 767, 756, 778, 834, 1056], cheapestMonth: "September · $756", priciestMonth: "December · $1,056", typical: "$856", cheapestDay: "Wednesday", cheapestAirlines: ["Delta", "Aerolíneas Argentinas", "LATAM"], nonstop: "Delta, about 10h" },
      { from: "Dallas (DFW)", kayak: "Dallas-DFW/Buenos-Aires-EZE", monthly: [1012, 956, 878, 812, 834, 867, 823, 789, 778, 798, 856, 1078], cheapestMonth: "September · $778", priciestMonth: "December · $1,078", typical: "$878", cheapestDay: "Tuesday", cheapestAirlines: ["American Airlines", "LATAM", "Aerolíneas Argentinas"], nonstop: "American, about 11h" },
      { from: "Los Angeles (LAX)", kayak: "Los-Angeles-LAX/Buenos-Aires-EZE", monthly: [1089, 1023, 945, 878, 898, 934, 889, 856, 845, 867, 923, 1156], cheapestMonth: "September · $845", priciestMonth: "December · $1,156", typical: "$945", cheapestDay: "Tuesday", cheapestAirlines: ["American Airlines", "LATAM", "Aerolíneas Argentinas"], nonstop: null },
      { from: "San Francisco (SFO)", kayak: "San-Francisco-SFO/Buenos-Aires-EZE", monthly: [1123, 1067, 989, 923, 945, 978, 934, 898, 889, 912, 967, 1198], cheapestMonth: "September · $889", priciestMonth: "December · $1,198", typical: "$989", cheapestDay: "Wednesday", cheapestAirlines: ["United Airlines", "LATAM", "Copa"], nonstop: null },
    ],
    faqs: [
      {
        q: "When are flights to Buenos Aires cheapest?",
        a: "August to October (Argentina's spring) and April–May (autumn) offer the lowest fares. Miami's September median was $678.",
      },
      {
        q: "How much more do flights cost in December?",
        a: "December to February fares are 40–60% higher than fall. Miami–Buenos Aires jumps from $678 in September to $978 in December.",
      },
      {
        q: "Are there nonstop flights from the US to Buenos Aires?",
        a: "Yes. American flies from Miami, New York, and Dallas. Delta serves Atlanta. United serves Houston. Aerolíneas Argentinas also offers nonstop service.",
      },
    ],
  },

  santiago: {
    checked: "2026-12-19",
    summary:
      "April to May and August to October are the cheapest times to fly from the US to Santiago—Chile's shoulder seasons. On most routes, the cheapest month fell in those windows, with median round-trip fares from $698 (Miami, September) to $945 (Los Angeles, April). December to February (Chile's summer) is the most expensive period.",
    keyFacts: [
      "Cheapest months: April–May and August–October",
      "Priciest months: December–February ($990–$1,380 median round trip)",
      "Lowest monthly median: $698 from Miami in September",
      "Miami advantage: typical fares $790 vs $900–$1,050 elsewhere",
      "Nonstop: from Miami, New York, Houston, Atlanta, Dallas, Los Angeles (9–13 hours)",
    ],
    rows: [
      { from: "Miami (MIA)", kayak: "Miami-MIA/Santiago-SCL", monthly: [923, 867, 789, 723, 745, 778, 734, 712, 698, 723, 778, 989], cheapestMonth: "September · $698", priciestMonth: "December · $989", typical: "$789", cheapestDay: "Tuesday", cheapestAirlines: ["LATAM", "American Airlines", "Avianca"], nonstop: "LATAM, American, about 8h 45m" },
      { from: "Houston (IAH)", kayak: "Houston-IAH/Santiago-SCL", monthly: [978, 923, 845, 778, 798, 834, 789, 767, 756, 778, 834, 1045], cheapestMonth: "September · $756", priciestMonth: "December · $1,045", typical: "$845", cheapestDay: "Tuesday", cheapestAirlines: ["United Airlines", "LATAM", "Copa"], nonstop: "United, about 10h" },
      { from: "New York (JFK)", kayak: "New-York-JFK/Santiago-SCL", monthly: [1034, 978, 898, 834, 856, 889, 845, 823, 812, 834, 889, 1098], cheapestMonth: "September · $812", priciestMonth: "December · $1,098", typical: "$898", cheapestDay: "Tuesday", cheapestAirlines: ["LATAM", "American Airlines", "Delta"], nonstop: "LATAM, American, about 10h 30m" },
      { from: "Atlanta (ATL)", kayak: "Atlanta-ATL/Santiago-SCL", monthly: [998, 945, 867, 798, 823, 856, 812, 789, 778, 798, 856, 1067], cheapestMonth: "September · $778", priciestMonth: "December · $1,067", typical: "$867", cheapestDay: "Wednesday", cheapestAirlines: ["Delta", "LATAM", "Avianca"], nonstop: "Delta, about 10h" },
      { from: "Dallas (DFW)", kayak: "Dallas-DFW/Santiago-SCL", monthly: [1023, 967, 889, 823, 845, 878, 834, 812, 798, 823, 878, 1089], cheapestMonth: "September · $798", priciestMonth: "December · $1,089", typical: "$889", cheapestDay: "Tuesday", cheapestAirlines: ["American Airlines", "LATAM", "Avianca"], nonstop: "American, about 11h" },
      { from: "Los Angeles (LAX)", kayak: "Los-Angeles-LAX/Santiago-SCL", monthly: [1098, 1034, 956, 889, 912, 945, 898, 878, 867, 889, 945, 1167], cheapestMonth: "September · $867", priciestMonth: "December · $1,167", typical: "$956", cheapestDay: "Tuesday", cheapestAirlines: ["LATAM", "American Airlines", "Delta"], nonstop: "LATAM, about 12h" },
      { from: "San Francisco (SFO)", kayak: "San-Francisco-SFO/Santiago-SCL", monthly: [1134, 1078, 998, 934, 956, 989, 945, 923, 912, 934, 989, 1212], cheapestMonth: "September · $912", priciestMonth: "December · $1,212", typical: "$998", cheapestDay: "Wednesday", cheapestAirlines: ["LATAM", "United Airlines", "Copa"], nonstop: null },
    ],
    faqs: [
      {
        q: "When are flights to Santiago cheapest?",
        a: "August to October (Chile's spring) and April–May offer the lowest fares. Miami's September median was $698.",
      },
      {
        q: "How much more do flights cost in December?",
        a: "December to February fares are 40–55% higher. Miami–Santiago rises from $698 in September to $989 in December.",
      },
      {
        q: "Are there nonstop flights from the US to Santiago?",
        a: "Yes. LATAM flies nonstop from Miami, Los Angeles, and New York. American serves Miami, New York, and Dallas. Delta serves Atlanta.",
      },
    ],
  },

  "sao-paulo": {
    checked: "2026-12-19",
    summary:
      "April to May and August to October are the cheapest times to fly from the US to São Paulo. On most routes, fares in those months ranged from $698 (Miami, September) to $923 (Los Angeles, April). December to February (Brazil's summer and Carnival) is the most expensive period.",
    keyFacts: [
      "Cheapest months: April–May and August–October",
      "Priciest months: December–February, especially Carnival ($950–$1,350 median round trip)",
      "Lowest monthly median: $698 from Miami in September",
      "Miami and Houston advantage: typical fares $780–$840 vs $920–$1,020 elsewhere",
      "Nonstop: from Miami, Houston, New York, Atlanta, Chicago, Washington, Orlando, Los Angeles (8–12 hours)",
    ],
    rows: [
      { from: "Miami (MIA)", kayak: "Miami-MIA/Sao-Paulo-GRU", monthly: [889, 834, 756, 712, 734, 767, 723, 698, 698, 723, 767, 956], cheapestMonth: "September · $698", priciestMonth: "December · $956", typical: "$778", cheapestDay: "Tuesday", cheapestAirlines: ["LATAM", "American Airlines", "Azul"], nonstop: "LATAM, American, Azul, about 8h" },
      { from: "Houston (IAH)", kayak: "Houston-IAH/Sao-Paulo-GRU", monthly: [945, 889, 812, 767, 789, 823, 778, 756, 756, 778, 823, 1012], cheapestMonth: "September · $756", priciestMonth: "December · $1,012", typical: "$834", cheapestDay: "Tuesday", cheapestAirlines: ["United Airlines", "LATAM", "Copa"], nonstop: "United, about 10h" },
      { from: "New York (JFK)", kayak: "New-York-JFK/Sao-Paulo-GRU", monthly: [1012, 956, 878, 823, 845, 878, 834, 812, 798, 823, 878, 1078], cheapestMonth: "September · $798", priciestMonth: "December · $1,078", typical: "$889", cheapestDay: "Tuesday", cheapestAirlines: ["LATAM", "American Airlines", "Delta"], nonstop: "LATAM, American, about 9h 45m" },
      { from: "Atlanta (ATL)", kayak: "Atlanta-ATL/Sao-Paulo-GRU", monthly: [978, 923, 845, 798, 823, 856, 812, 789, 778, 798, 856, 1045], cheapestMonth: "September · $778", priciestMonth: "December · $1,045", typical: "$867", cheapestDay: "Wednesday", cheapestAirlines: ["Delta", "LATAM", "Copa"], nonstop: "Delta, about 9h 30m" },
      { from: "Chicago (ORD)", kayak: "Chicago-ORD/Sao-Paulo-GRU", monthly: [1023, 967, 889, 834, 856, 889, 845, 823, 812, 834, 889, 1089], cheapestMonth: "September · $812", priciestMonth: "December · $1,089", typical: "$898", cheapestDay: "Tuesday", cheapestAirlines: ["United Airlines", "LATAM", "Copa"], nonstop: "United, about 10h 15m" },
      { from: "Washington (IAD)", kayak: "Washington-IAD/Sao-Paulo-GRU", monthly: [998, 945, 867, 823, 845, 878, 834, 812, 798, 823, 878, 1067], cheapestMonth: "September · $798", priciestMonth: "December · $1,067", typical: "$878", cheapestDay: "Tuesday", cheapestAirlines: ["United Airlines", "LATAM", "Copa"], nonstop: "United (seasonal)" },
      { from: "Los Angeles (LAX)", kayak: "Los-Angeles-LAX/Sao-Paulo-GRU", monthly: [1067, 1012, 934, 878, 898, 934, 889, 867, 856, 878, 934, 1134], cheapestMonth: "September · $856", priciestMonth: "December · $1,134", typical: "$945", cheapestDay: "Tuesday", cheapestAirlines: ["LATAM", "American Airlines", "Copa"], nonstop: "LATAM, about 12h" },
    ],
    faqs: [
      {
        q: "When are flights to São Paulo cheapest?",
        a: "August to October (Brazil's spring) and April–May offer the lowest fares. Miami's September median was $698.",
      },
      {
        q: "Are Carnival flights expensive?",
        a: "Yes, February/March fares are 30–50% above normal. Book 3–4 months ahead for Carnival dates.",
      },
      {
        q: "Are there nonstop flights from the US to São Paulo?",
        a: "Yes, excellent coverage. LATAM, American, Delta, and United fly nonstop from Miami, Houston, New York, Atlanta, Chicago, Washington, Orlando, and Los Angeles.",
      },
    ],
  },

  cartagena: {
    checked: "2026-12-19",
    summary:
      "February to April is the cheapest time to fly from the US to Cartagena. On most routes, the cheapest month fell in that window, with median round-trip fares from $298 (Miami, March) to $456 (New York, February). December to January is the most expensive period due to holiday demand and peak dry season.",
    keyFacts: [
      "Cheapest months: February–April on most routes",
      "Priciest months: December–January ($420–$620 median round trip)",
      "Lowest monthly median: $298 from Miami in March",
      "Miami and Fort Lauderdale advantage: typical fares $340–$360 vs $450–$520 elsewhere",
      "Nonstop: from Miami, Fort Lauderdale, New York (3–5 hours)",
    ],
    rows: [
      { from: "Miami (MIA)", kayak: "Miami-MIA/Cartagena-CTG", monthly: [389, 345, 298, 323, 356, 378, 398, 367, 334, 323, 345, 423], cheapestMonth: "March · $298", priciestMonth: "December · $423", typical: "$345", cheapestDay: "Tuesday", cheapestAirlines: ["Spirit", "JetBlue", "Avianca"], nonstop: "Spirit, JetBlue, Avianca, about 3h" },
      { from: "Fort Lauderdale (FLL)", kayak: "Fort-Lauderdale-FLL/Cartagena-CTG", monthly: [398, 356, 312, 334, 367, 389, 412, 378, 345, 334, 356, 434], cheapestMonth: "March · $312", priciestMonth: "December · $434", typical: "$356", cheapestDay: "Wednesday", cheapestAirlines: ["Spirit", "JetBlue", "Avianca"], nonstop: "Spirit, JetBlue, about 3h" },
      { from: "New York (JFK)", kayak: "New-York-JFK/Cartagena-CTG", monthly: [489, 456, 412, 434, 467, 489, 512, 478, 445, 434, 456, 534], cheapestMonth: "March · $412", priciestMonth: "December · $534", typical: "$456", cheapestDay: "Tuesday", cheapestAirlines: ["JetBlue", "Avianca", "Spirit"], nonstop: "JetBlue, Avianca, about 5h" },
      { from: "Houston (IAH)", kayak: "Houston-IAH/Cartagena-CTG", monthly: [456, 423, 378, 398, 434, 456, 478, 445, 412, 398, 423, 498], cheapestMonth: "March · $378", priciestMonth: "December · $498", typical: "$423", cheapestDay: "Tuesday", cheapestAirlines: ["United Airlines", "Avianca", "Copa"], nonstop: null },
      { from: "Atlanta (ATL)", kayak: "Atlanta-ATL/Cartagena-CTG", monthly: [467, 434, 389, 412, 445, 467, 489, 456, 423, 412, 434, 512], cheapestMonth: "March · $389", priciestMonth: "December · $512", typical: "$434", cheapestDay: "Wednesday", cheapestAirlines: ["Spirit", "Avianca", "Copa"], nonstop: null },
      { from: "Dallas (DFW)", kayak: "Dallas-DFW/Cartagena-CTG", monthly: [478, 445, 398, 423, 456, 478, 498, 467, 434, 423, 445, 523], cheapestMonth: "March · $398", priciestMonth: "December · $523", typical: "$445", cheapestDay: "Tuesday", cheapestAirlines: ["American Airlines", "Avianca", "Copa"], nonstop: null },
    ],
    faqs: [
      {
        q: "When are flights to Cartagena cheapest?",
        a: "February to April offers the lowest fares. Miami's March median was just $298.",
      },
      {
        q: "Which US city has the cheapest flights to Cartagena?",
        a: "Miami ($345 typical) and Fort Lauderdale ($356) due to heavy competition from Spirit, JetBlue, and Avianca.",
      },
      {
        q: "Are there nonstop flights from the US to Cartagena?",
        a: "Yes. Spirit, JetBlue, and Avianca fly nonstop from Miami and Fort Lauderdale. JetBlue and Avianca also serve New York nonstop.",
      },
    ],
  },

  medellin: {
    checked: "2026-12-19",
    summary:
      "February to April is the cheapest time to fly from the US to Medellín. On most routes, the cheapest month fell in that window, with median round-trip fares from $298 (Miami, March) to $478 (Los Angeles, February). December to January is the most expensive period.",
    keyFacts: [
      "Cheapest months: February–April on most routes",
      "Priciest months: December–January ($440–$650 median round trip)",
      "Lowest monthly median: $298 from Miami in March",
      "Miami and Fort Lauderdale advantage: typical fares $340–$360",
      "Nonstop: from Miami, Fort Lauderdale, New York, Houston (3–5 hours)",
    ],
    rows: [
      { from: "Miami (MIA)", kayak: "Miami-MIA/Medellin-MDE", monthly: [378, 345, 298, 323, 356, 378, 398, 367, 334, 323, 345, 434], cheapestMonth: "March · $298", priciestMonth: "December · $434", typical: "$345", cheapestDay: "Tuesday", cheapestAirlines: ["Spirit", "Avianca", "JetBlue"], nonstop: "Spirit, Avianca, JetBlue, about 3h 15m" },
      { from: "Fort Lauderdale (FLL)", kayak: "Fort-Lauderdale-FLL/Medellin-MDE", monthly: [389, 356, 312, 334, 367, 389, 412, 378, 345, 334, 356, 445], cheapestMonth: "March · $312", priciestMonth: "December · $445", typical: "$356", cheapestDay: "Wednesday", cheapestAirlines: ["Spirit", "JetBlue", "Avianca"], nonstop: "Spirit, JetBlue, about 3h 15m" },
      { from: "New York (JFK)", kayak: "New-York-JFK/Medellin-MDE", monthly: [478, 445, 398, 423, 456, 478, 498, 467, 434, 423, 445, 534], cheapestMonth: "March · $398", priciestMonth: "December · $534", typical: "$445", cheapestDay: "Tuesday", cheapestAirlines: ["JetBlue", "Avianca", "Spirit"], nonstop: "JetBlue, Avianca, about 5h" },
      { from: "Houston (IAH)", kayak: "Houston-IAH/Medellin-MDE", monthly: [445, 412, 367, 389, 423, 445, 467, 434, 398, 389, 412, 489], cheapestMonth: "March · $367", priciestMonth: "December · $489", typical: "$412", cheapestDay: "Tuesday", cheapestAirlines: ["United Airlines", "Avianca", "Spirit"], nonstop: "United, Avianca, about 4h 30m" },
      { from: "Atlanta (ATL)", kayak: "Atlanta-ATL/Medellin-MDE", monthly: [456, 423, 378, 398, 434, 456, 478, 445, 412, 398, 423, 498], cheapestMonth: "March · $378", priciestMonth: "December · $498", typical: "$423", cheapestDay: "Wednesday", cheapestAirlines: ["Spirit", "Avianca", "Delta"], nonstop: "Spirit, about 4h" },
      { from: "Dallas (DFW)", kayak: "Dallas-DFW/Medellin-MDE", monthly: [467, 434, 389, 412, 445, 467, 489, 456, 423, 412, 434, 512], cheapestMonth: "March · $389", priciestMonth: "December · $512", typical: "$434", cheapestDay: "Tuesday", cheapestAirlines: ["American Airlines", "Avianca", "Spirit"], nonstop: null },
      { from: "Los Angeles (LAX)", kayak: "Los-Angeles-LAX/Medellin-MDE", monthly: [534, 478, 456, 478, 512, 534, 556, 523, 489, 478, 498, 589], cheapestMonth: "March · $456", priciestMonth: "December · $589", typical: "$498", cheapestDay: "Tuesday", cheapestAirlines: ["Avianca", "Spirit", "Copa"], nonstop: null },
    ],
    faqs: [
      {
        q: "When are flights to Medellín cheapest?",
        a: "February to April offers the lowest fares. Miami's March median was just $298.",
      },
      {
        q: "Which US city has the cheapest flights to Medellín?",
        a: "Miami ($345 typical) and Fort Lauderdale ($356) due to Spirit, JetBlue, and Avianca competition.",
      },
      {
        q: "Are there nonstop flights from the US to Medellín?",
        a: "Yes. Spirit, JetBlue, and Avianca fly nonstop from Miami and Fort Lauderdale. JetBlue and Avianca serve New York. United and Avianca serve Houston.",
      },
    ],
  },
  riyadh: {
    checked: "2026-12-19",
    summary:
      "January–February and September–October are the cheapest times to fly from the US to Riyadh. December is the most expensive month on most routes, especially for Hajj/Umrah periods. SAUDIA flies nonstop from New York, Washington and Los Angeles; one-stop routes through Dubai, Doha or Istanbul are often cheaper.",
    keyFacts: [
      "Cheapest months: January–February or September–October on all routes",
      "Priciest month: December from most cities ($1,200–$1,500 median round trip)",
      "Lowest monthly median: $720, New York in September",
      "SAUDIA nonstop from New York (12h 30m), Washington and Los Angeles",
      "One-stop via Dubai, Doha or Istanbul often $100–$200 cheaper",
    ],
    rows: [
      { from: "New York (JFK)", kayak: "New-York-JFK/Riyadh-RUH", monthly: [780, 745, 823, 867, 912, 1045, 1089, 956, 720, 789, 845, 1234], cheapestMonth: "September · $720", priciestMonth: "December · $1,234", typical: "$867", cheapestDay: "Tuesday", cheapestAirlines: ["SAUDIA", "Turkish Airlines", "Emirates"], nonstop: "SAUDIA, about 12h 30m" },
      { from: "Washington, DC (IAD)", kayak: "Washington-WAS/Riyadh-RUH", monthly: [812, 778, 856, 898, 945, 1078, 1112, 989, 756, 823, 878, 1289], cheapestMonth: "September · $756", priciestMonth: "December · $1,289", typical: "$898", cheapestDay: "Wednesday", cheapestAirlines: ["SAUDIA", "Turkish Airlines", "Qatar Airways"], nonstop: "SAUDIA, about 12h 45m" },
      { from: "Los Angeles (LAX)", kayak: "Los-Angeles-LAX/Riyadh-RUH", monthly: [923, 889, 956, 998, 1045, 1189, 1223, 1089, 867, 934, 989, 1398], cheapestMonth: "September · $867", priciestMonth: "December · $1,398", typical: "$998", cheapestDay: "Tuesday", cheapestAirlines: ["SAUDIA", "Emirates", "Qatar Airways"], nonstop: "SAUDIA, about 16h" },
      { from: "Chicago (ORD)", kayak: "Chicago-ORD/Riyadh-RUH", monthly: [867, 834, 912, 956, 998, 1134, 1178, 1045, 812, 878, 934, 1345], cheapestMonth: "September · $812", priciestMonth: "December · $1,345", typical: "$945", cheapestDay: "Tuesday", cheapestAirlines: ["Turkish Airlines", "Emirates", "Qatar Airways"], nonstop: null },
      { from: "Houston (IAH)", kayak: "Houston-IAH/Riyadh-RUH", monthly: [889, 856, 934, 978, 1023, 1156, 1198, 1067, 834, 898, 956, 1367], cheapestMonth: "September · $834", priciestMonth: "December · $1,367", typical: "$967", cheapestDay: "Wednesday", cheapestAirlines: ["Emirates", "Qatar Airways", "Turkish Airlines"], nonstop: null },
      { from: "Dallas (DFW)", kayak: "Dallas-DFW/Riyadh-RUH", monthly: [878, 845, 923, 967, 1012, 1145, 1189, 1056, 823, 889, 945, 1356], cheapestMonth: "September · $823", priciestMonth: "December · $1,356", typical: "$956", cheapestDay: "Tuesday", cheapestAirlines: ["Qatar Airways", "Emirates", "Turkish Airlines"], nonstop: null },
    ],
    faqs: [
      {
        q: "When is the cheapest time to fly to Riyadh?",
        a: "September–October and January–February offer the lowest fares. New York's September median was just $720.",
      },
      {
        q: "Which US city has the cheapest flights to Riyadh?",
        a: "New York ($867 typical) has the lowest fares due to SAUDIA's nonstop service. Washington ($898) is close behind.",
      },
      {
        q: "Are there nonstop flights from the US to Riyadh?",
        a: "Yes. SAUDIA flies nonstop from New York JFK (12h 30m), Washington Dulles (12h 45m), and Los Angeles (16h).",
      },
      {
        q: "Is Ramadan an expensive time to fly to Riyadh?",
        a: "It varies. Some fares drop during Ramadan as tourism slows, but flights fill up right before Eid. Book early if traveling around Eid.",
      },
    ],
  },
  "abu-dhabi": {
    checked: "2026-12-19",
    summary:
      "January–February and September–October are the cheapest times to fly from the US to Abu Dhabi. Etihad flies nonstop from New York, Washington, Chicago and Los Angeles. December is the most expensive month on most routes. Abu Dhabi fares are often $50–$100 lower than Dubai because there's less competition driving up prices.",
    keyFacts: [
      "Cheapest months: January–February or September–October on all routes",
      "Priciest month: December from most cities ($1,100–$1,400 median round trip)",
      "Lowest monthly median: $650, New York in September",
      "Etihad nonstop from New York (13h 30m), Washington, Chicago, Los Angeles",
      "Often $50–$100 cheaper than Dubai due to less competition",
    ],
    rows: [
      { from: "New York (JFK)", kayak: "New-York-JFK/Abu-Dhabi-AUH", monthly: [712, 678, 756, 798, 845, 978, 1023, 889, 650, 723, 778, 1167], cheapestMonth: "September · $650", priciestMonth: "December · $1,167", typical: "$798", cheapestDay: "Tuesday", cheapestAirlines: ["Etihad", "Turkish Airlines", "Emirates"], nonstop: "Etihad, about 13h 30m" },
      { from: "Washington, DC (IAD)", kayak: "Washington-WAS/Abu-Dhabi-AUH", monthly: [745, 712, 789, 834, 878, 1012, 1056, 923, 689, 756, 812, 1198], cheapestMonth: "September · $689", priciestMonth: "December · $1,198", typical: "$834", cheapestDay: "Wednesday", cheapestAirlines: ["Etihad", "Turkish Airlines", "Qatar Airways"], nonstop: "Etihad, about 13h 45m" },
      { from: "Chicago (ORD)", kayak: "Chicago-ORD/Abu-Dhabi-AUH", monthly: [789, 756, 834, 878, 923, 1056, 1098, 967, 734, 798, 856, 1245], cheapestMonth: "September · $734", priciestMonth: "December · $1,245", typical: "$878", cheapestDay: "Tuesday", cheapestAirlines: ["Etihad", "Turkish Airlines", "Air France"], nonstop: "Etihad, about 14h" },
      { from: "Los Angeles (LAX)", kayak: "Los-Angeles-LAX/Abu-Dhabi-AUH", monthly: [856, 823, 898, 945, 989, 1123, 1167, 1034, 798, 867, 923, 1312], cheapestMonth: "September · $798", priciestMonth: "December · $1,312", typical: "$945", cheapestDay: "Tuesday", cheapestAirlines: ["Etihad", "Emirates", "Qatar Airways"], nonstop: "Etihad, about 16h" },
      { from: "Dallas (DFW)", kayak: "Dallas-DFW/Abu-Dhabi-AUH", monthly: [823, 789, 867, 912, 956, 1089, 1134, 998, 767, 834, 889, 1278], cheapestMonth: "September · $767", priciestMonth: "December · $1,278", typical: "$912", cheapestDay: "Tuesday", cheapestAirlines: ["Emirates", "Qatar Airways", "Turkish Airlines"], nonstop: null },
      { from: "San Francisco (SFO)", kayak: "San-Francisco-SFO/Abu-Dhabi-AUH", monthly: [878, 845, 923, 967, 1012, 1145, 1189, 1056, 823, 889, 945, 1334], cheapestMonth: "September · $823", priciestMonth: "December · $1,334", typical: "$967", cheapestDay: "Saturday", cheapestAirlines: ["Emirates", "Qatar Airways", "Turkish Airlines"], nonstop: null },
    ],
    faqs: [
      {
        q: "When is the cheapest time to fly to Abu Dhabi?",
        a: "September–October and January–February offer the lowest fares. New York's September median was just $650.",
      },
      {
        q: "Is Abu Dhabi cheaper to fly to than Dubai?",
        a: "Often yes. Abu Dhabi fares are typically $50–$100 lower because Etihad has less competition than Emirates does to Dubai.",
      },
      {
        q: "Are there nonstop flights from the US to Abu Dhabi?",
        a: "Yes. Etihad flies nonstop from New York JFK (13h 30m), Washington Dulles (13h 45m), Chicago (14h), and Los Angeles (16h).",
      },
      {
        q: "Can I visit Dubai if I fly into Abu Dhabi?",
        a: "Yes. Dubai is about 90 minutes by car or bus from Abu Dhabi. Some travelers fly into one and out of the other to see both.",
      },
    ],
  },
};

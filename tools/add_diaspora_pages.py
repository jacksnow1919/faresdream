"""Add diaspora route definitions to route-pages.ts"""
import re
import os

os.chdir('/home/rakazo/work/faresdream-live')

with open('src/lib/route-pages.ts') as f:
    content = f.read()

# New airports to add
new_airports = '''  MNL: { code: "MNL", city: "Manila", name: "Ninoy Aquino International", tz: "Asia/Manila", lat: 14.5086, lon: 121.0197 },
  LOS: { code: "LOS", city: "Lagos", name: "Murtala Muhammed International", tz: "Africa/Lagos", lat: 6.5774, lon: 3.3214 },
  IAH: { code: "IAH", city: "Houston", name: "George Bush Intercontinental", tz: "America/Chicago", lat: 29.9902, lon: -95.3368 },'''

# Insert new airports before the closing brace of routeAirports
pattern = r'(BOM: \{ code: "BOM".*?\},)\n(\};)'
if 'MNL:' not in content:
    content = re.sub(pattern, r'\1\n' + new_airports + r'\n\2', content, flags=re.S)
    print("Added new airports: MNL, LOS, IAH")

# New guide references to add
new_guides = '''  nigeria: { label: "Emergency flights to Nigeria", href: "/guides/last-minute-emergency-flights-to-nigeria-from-usa" },
  philippines: { label: "Student flights to Philippines", href: "/guides/student-flights-to-philippines-from-usa" },'''

# Insert guides before the closing brace of G
pattern = r'(india: \{ label: "Cheapest time.*?\},)\n(\};)'
if 'nigeria:' not in content:
    content = re.sub(pattern, r'\1\n' + new_guides + r'\n\2', content, flags=re.S)
    print("Added new guides: nigeria, philippines")

# Visa/travel tips
NIGERIA_VISA = '"US citizens need a Nigerian visa before they fly. Apply through the Nigeria Immigration Service (NIS) portal or at a Nigerian embassy."'
PHILIPPINES_VISA = '"US citizens do not need a visa for tourist stays up to 30 days in the Philippines. For longer stays, apply at a Philippine embassy."'

# New routes to add
new_routes = '''  {
    from: "ORD",
    to: "DEL",
    tips: [
      INDIA_VISA,
      "No nonstop flights from Chicago to Delhi; most routes connect through Europe (Frankfurt, London) or the Middle East (Dubai, Doha).",
      "April is the cheapest month in fare data ($782 round trip); December is most expensive ($1,524).",
    ],
    guide: G.india,
  },
  {
    from: "SFO",
    to: "DEL",
    tips: [
      INDIA_VISA,
      "Air India operates the only nonstop from San Francisco to Delhi (about 15.5 hours).",
      "April is the cheapest month ($762 round trip); December is most expensive ($1,391).",
    ],
    guide: G.india,
  },
  {
    from: "LAX",
    to: "MNL",
    tips: [
      ''' + PHILIPPINES_VISA + ''',
      "Philippine Airlines flies nonstop from LAX to Manila (about 15h 34m).",
      "April is the cheapest month ($746 round trip); December is most expensive ($1,491).",
    ],
    guide: G.philippines,
  },
  {
    from: "SFO",
    to: "MNL",
    tips: [
      ''' + PHILIPPINES_VISA + ''',
      "United Airlines and Philippine Airlines both fly nonstop from SFO to Manila (about 15 hours).",
      "April is the cheapest month ($811 round trip); December is most expensive ($1,391).",
    ],
    guide: G.philippines,
  },
  {
    from: "IAH",
    to: "LOS",
    tips: [
      ''' + NIGERIA_VISA + ''',
      "No nonstop flights from Houston to Lagos; most routes connect through Europe (London, Frankfurt) or Africa (Addis Ababa).",
      "March is the cheapest month ($1,196 round trip); December is most expensive ($2,000).",
    ],
    guide: G.nigeria,
  },
  {
    from: "JFK",
    to: "LOS",
    tips: [
      ''' + NIGERIA_VISA + ''',
      "No nonstop flights from JFK to Lagos; common connections through Addis Ababa (Ethiopian), Casablanca (Royal Air Maroc), or European hubs.",
      "October is the cheapest month ($1,028 round trip); December is most expensive ($1,882) due to Christmas travel.",
    ],
    guide: G.nigeria,
  },
  {
    from: "ATL",
    to: "LOS",
    tips: [
      ''' + NIGERIA_VISA + ''',
      "Delta flies nonstop from Atlanta to Lagos (about 10h 41m), the only direct US-Nigeria flight.",
      "September is the cheapest month ($1,573 round trip); December is most expensive ($2,267).",
    ],
    guide: G.nigeria,
  },'''

# Find the last route entry and add new routes after it
pattern = r'(\s*\{\s*from: "EWR",\s*to: "BOM",.*?guide: G\.india,\s*\},)\n(\];)'
if 'from: "ORD",\n    to: "DEL"' not in content:
    content = re.sub(pattern, r'\1\n' + new_routes + r'\n\2', content, flags=re.S)
    print("Added 7 new diaspora routes")

with open('src/lib/route-pages.ts', 'w') as f:
    f.write(content)

print("Done! Updated route-pages.ts")

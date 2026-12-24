# Page QA Checklist

Before publishing ANY page, verify these items. Created Dec 24, 2026 after audit found accuracy issues.

## Critical (Must fix before publish)

### 1. Accuracy - Facts
- [ ] Every specific claim is verified with an official source
- [ ] Airline routes/schedules checked on airline's own website
- [ ] Visa requirements checked on official government sites
- [ ] No "facts" copied from other travel blogs without verification

### 2. Accuracy - Numbers
- [ ] No specific percentages without sources (e.g., "saves 20-50%")
  - **Allowed:** "often cheaper", "can save significantly", "varies by route"
  - **Not allowed:** "20-50% cheaper" without a cited source
- [ ] No specific dollar amounts without source (unless from KAYAK data with date)
- [ ] Price ranges are realistic and sourced or marked as estimates

### 3. Sources
- [ ] Every page has at least ONE source in sources array
- [ ] Sources link to official/authoritative sites (airline, government, ARC, DOT)
- [ ] Sources have checked dates within last 90 days
- [ ] In-text claims like "US State Dept" are clickable links

## High (Should fix)

### 4. Copy Rules
- [ ] No em dashes (–) — use "to" instead (e.g., "15 to 45 minutes" not "15–45 minutes")
- [ ] No leftover template text (e.g., "Found your month?" on non-fare pages)
- [ ] Dates are consistent (updated date matches actual check date)

### 5. Internal Links
- [ ] At least 5 internal links per page
- [ ] Related section has 3-4 relevant links
- [ ] Cross-link to: relevant destination, airline, other guides
- [ ] No broken internal links

### 6. UX
- [ ] DIAL50 popup disabled on emergency/bereavement pages (checked in CallDealsModal.tsx)
- [ ] CTA text matches page type (fare pages vs. non-fare pages)
- [ ] No insensitive promotions on grief-related content

## Medium (Nice to have)

### 7. Schema & Technical
- [ ] JSON-LD Article schema has image property
- [ ] FAQ schema has real, helpful Q&As
- [ ] Page is in sitemap
- [ ] Canonical URL is correct

### 8. Trust Signals
- [ ] Author name is real or branded team name
- [ ] Author bio explains expertise
- [ ] "Last checked" date is accurate

## Page Types - Specific Checks

### Emergency/Bereavement Pages
- [ ] No promotional popups
- [ ] Tone is helpful, not salesy
- [ ] Emergency visa options explained
- [ ] Bereavement fare policies verified with airlines

### Fare-Based Pages (using KAYAK data)
- [ ] Data source (KAYAK) is credited
- [ ] Check date is accurate
- [ ] Methodology explained
- [ ] Disclaimer: "prices change, your fare can be higher or lower"

### Non-Fare Guides
- [ ] No leftover fare template text
- [ ] CTA says "Ready to book? Search flights or call now."
- [ ] No promises of specific savings without source

---

## How to Use

1. **Before creating:** Read this checklist
2. **After writing:** Run through every item
3. **Before merging:** Final check on staging
4. **After issues found:** Update this checklist with new items

## Audit History

| Date | Pages Audited | Issues Found | Fixed |
|------|---------------|--------------|-------|
| Dec 24, 2026 | 12 new guides | Nonstop airports wrong, unsourced %, em dashes, missing sources | Yes |

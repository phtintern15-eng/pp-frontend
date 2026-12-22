/**
 * Aurelia Private Estates - Self-Contained JavaScript Data & Logic
 * Comprehensive Luxury Real Estate Directory across 11 Countries
 */

// 1. International Properties Database (66+ Hand-Curated Luxury Estates)
let AURELIA_PROPERTIES = [
  // --- INDIA (6 Properties) ---
  {
    id: 'in-1',
    country: 'in',
    state: 'Maharashtra',
    city: 'Mumbai',
    locality: 'Worli',
    zip_code: '400018',
    title: 'The Worli Ocean Penthouse',
    location: 'Worli, Mumbai',
    category: 'Penthouse',
    priceValue: 28, // Cr / Equivalent Tier
    priceDisplay: '₹28.5 Cr',
    priceTier: 'tier3',
    beds: '5 BHK',
    sqft: '8,200 sq.ft',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    description: 'Triple-height duplex overlooking the Arabian Sea with private infinity pool and dedicated high-speed elevators.'
  },
  {
    id: 'in-2',
    country: 'in',
    state: 'Maharashtra',
    city: 'Mumbai',
    locality: 'Bandra',
    zip_code: '400050',
    title: 'Pali Hill Portuguese Haven',
    location: 'Bandra, Mumbai',
    category: 'Heritage Estate',
    priceValue: 18,
    priceDisplay: '₹18.0 Cr',
    priceTier: 'tier3',
    beds: '4 BHK',
    sqft: '5,500 sq.ft',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    description: 'Colonial heritage bungalow nestled inside prestigious leafy Pali Hill with manicured courtyards.'
  },
  {
    id: 'in-3',
    country: 'in',
    state: 'Goa',
    city: 'Assagao',
    locality: 'Assagao',
    zip_code: '403507',
    title: 'Sanctuary of Palms Villa',
    location: 'Assagao, Goa',
    category: 'Luxury Villa',
    priceValue: 12.5,
    priceDisplay: '₹12.5 Cr',
    priceTier: 'tier2',
    beds: '4 BHK',
    sqft: '6,400 sq.ft',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
    description: 'Bespoke Balinese-Portuguese luxury villa surrounded by dense Goan greenery with private basalt pool.'
  },
  {
    id: 'in-4',
    country: 'in',
    state: 'Karnataka',
    city: 'Bengaluru',
    locality: 'Whitefield',
    zip_code: '560066',
    title: 'The Glade Mansions',
    location: 'Whitefield, Bengaluru',
    category: 'Luxury Villa',
    priceValue: 8.9,
    priceDisplay: '₹8.9 Cr',
    priceTier: 'tier1',
    beds: '5 BHK',
    sqft: '7,100 sq.ft',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    description: 'Contemporary smart villa within a golf reserve featuring double-height glass facades and water features.'
  },
  {
    id: 'in-5',
    country: 'in',
    state: 'Haryana',
    city: 'Gurugram',
    locality: 'Golf Course Road',
    zip_code: '122002',
    title: 'Magnolia Sky Residence',
    location: 'Gurugram, Haryana',
    category: 'Apartment',
    priceValue: 14.2,
    priceDisplay: '₹14.2 Cr',
    priceTier: 'tier2',
    beds: '4 BHK',
    sqft: '6,200 sq.ft',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    description: 'Ultra-luxury golf course condominium with direct elevator access and concierge service.'
  },
  {
    id: 'in-6',
    country: 'in',
    state: 'Delhi',
    city: 'New Delhi',
    locality: 'Lutyens Delhi',
    zip_code: '110011',
    title: 'Lutyens Imperial Pavilion',
    location: 'Lutyens Delhi, New Delhi',
    category: 'Heritage Estate',
    priceValue: 45,
    priceDisplay: '₹45.0 Cr',
    priceTier: 'tier3',
    beds: '6 BHK',
    sqft: '11,500 sq.ft',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
    description: 'Exclusive sovereign estate in Delhi with sprawling private botanical lawns and diplomatic security.'
  },

  // --- UAE (6 Properties) ---
  {
    id: 'ae-1',
    country: 'ae',
    title: 'The Billionaire Frond Villa',
    location: 'Palm Jumeirah',
    city: 'Palm Jumeirah',
    category: 'Luxury Villa',
    priceValue: 22,
    priceDisplay: 'AED 22.5M',
    priceTier: 'tier3',
    beds: '6 Beds',
    sqft: '10,800 sq.ft',
    image: 'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1200&q=80',
    description: 'Direct private beach access on Palm Jumeirah with panoramic views of the Dubai Marina skyline.'
  },
  {
    id: 'ae-2',
    country: 'ae',
    title: 'Burj Crown Panoramic Sky Palace',
    location: 'Downtown Dubai',
    city: 'Downtown Dubai',
    category: 'Penthouse',
    priceValue: 14.5,
    priceDisplay: 'AED 14.5M',
    priceTier: 'tier2',
    beds: '4 Beds',
    sqft: '6,400 sq.ft',
    image: 'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1200&q=80',
    description: 'Soaring penthouse directly facing Burj Khalifa with 360-degree wrapped terrace and spa salon.'
  },
  {
    id: 'ae-3',
    country: 'ae',
    title: 'Emirates Hills Golf Manor',
    location: 'Emirates Hills',
    city: 'Emirates Hills',
    category: 'Luxury Villa',
    priceValue: 26,
    priceDisplay: 'AED 26.0M',
    priceTier: 'tier3',
    beds: '7 Beds',
    sqft: '14,000 sq.ft',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    description: 'The Beverly Hills of Dubai. Bespoke neoclassical architecture overlooking the Montgomerie golf greens.'
  },
  {
    id: 'ae-4',
    country: 'ae',
    title: 'Saadiyat Island Coral Pavilion',
    location: 'Saadiyat Island',
    city: 'Saadiyat Island',
    category: 'Luxury Villa',
    priceValue: 9.8,
    priceDisplay: 'AED 9.8M',
    priceTier: 'tier1',
    beds: '5 Beds',
    sqft: '7,500 sq.ft',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    description: 'Eco-conscious beachfront sanctuary located adjacent to Louvre Abu Dhabi and cultural district.'
  },
  {
    id: 'ae-5',
    country: 'ae',
    title: 'Marina Gate Skyline Suite',
    location: 'Dubai Marina',
    city: 'Dubai Marina',
    category: 'Apartment',
    priceValue: 7.2,
    priceDisplay: 'AED 7.2M',
    priceTier: 'tier1',
    beds: '3 Beds',
    sqft: '3,800 sq.ft',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    description: 'Full marina view designer apartment with private yacht mooring berth and health club.'
  },
  {
    id: 'ae-6',
    country: 'ae',
    title: 'Al Barari Royal Lagoon Retreat',
    location: 'Al Barari',
    city: 'Al Barari',
    category: 'Luxury Villa',
    priceValue: 13.9,
    priceDisplay: 'AED 13.9M',
    priceTier: 'tier2',
    beds: '5 Beds',
    sqft: '8,900 sq.ft',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
    description: 'Botanical oasis with botanical streams, private organic farm, and subterranean cinema.'
  },

  // --- USA (6 Properties) ---
  {
    id: 'us-1',
    country: 'us',
    title: 'Bel Air Contemporary Atelier',
    location: 'California',
    city: 'California',
    category: 'Luxury Villa',
    priceValue: 24,
    priceDisplay: '$24.5M',
    priceTier: 'tier3',
    beds: '6 Beds',
    sqft: '11,200 sq.ft',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    description: 'Striking cantilevered glass architecture overlooking Los Angeles basin out to the Pacific Ocean.'
  },
  {
    id: 'us-2',
    country: 'us',
    title: 'Tribeca Cast Iron Triplex',
    location: 'New York',
    city: 'New York',
    category: 'Penthouse',
    priceValue: 19.5,
    priceDisplay: '$19.5M',
    priceTier: 'tier3',
    beds: '4 Beds',
    sqft: '6,800 sq.ft',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    description: 'Iconic cobblestone Tribeca loft with private rooftop heated pool, original beams, and wine cellar.'
  },
  {
    id: 'us-3',
    country: 'us',
    title: 'Star Island Waterfront Sanctuary',
    location: 'Florida',
    city: 'Florida',
    category: 'Luxury Villa',
    priceValue: 29,
    priceDisplay: '$29.0M',
    priceTier: 'tier3',
    beds: '7 Beds',
    sqft: '12,500 sq.ft',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
    description: 'Miami ultra-prime deep-water frontage equipped for mega-yachts with resort-grade pool pavilion.'
  },
  {
    id: 'us-4',
    country: 'us',
    title: 'Lake Austin Modern Pavilion',
    location: 'Texas',
    city: 'Texas',
    category: 'Luxury Villa',
    priceValue: 11.8,
    priceDisplay: '$11.8M',
    priceTier: 'tier2',
    beds: '5 Beds',
    sqft: '8,400 sq.ft',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
    description: 'Limestone and cedar lakefront sanctuary with private motorized boat dock and infinity pool.'
  },
  {
    id: 'us-5',
    country: 'us',
    title: 'Central Park West Classical Suite',
    location: 'New York',
    city: 'New York',
    category: 'Apartment',
    priceValue: 8.5,
    priceDisplay: '$8.5M',
    priceTier: 'tier1',
    beds: '3 Beds',
    sqft: '3,600 sq.ft',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
    description: 'Full park views from pre-war white-glove building with wood-burning fireplaces and library.'
  },
  {
    id: 'us-6',
    country: 'us',
    title: 'Montecito Mediterranean Compound',
    location: 'California',
    city: 'California',
    category: 'Heritage Estate',
    priceValue: 13.5,
    priceDisplay: '$13.5M',
    priceTier: 'tier2',
    beds: '5 Beds',
    sqft: '7,900 sq.ft',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    description: 'Spanish colonial revival manor shaded by centenary olive trees and mountain views.'
  },

  // --- UNITED KINGDOM (6 Properties) ---
  {
    id: 'uk-1',
    country: 'uk',
    title: 'One Hyde Park Parkside Suite',
    location: 'London',
    city: 'London',
    category: 'Apartment',
    priceValue: 18.5,
    priceDisplay: '£18.5M',
    priceTier: 'tier3',
    beds: '4 Beds',
    sqft: '4,800 sq.ft',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    description: 'Knightsbridge icon with Mandarin Oriental 24-hour room service, wine cellar, and private cinema.'
  },
  {
    id: 'uk-2',
    country: 'uk',
    title: 'Cotswolds Manor & Equestrian Stud',
    location: 'Cotswolds',
    city: 'Cotswolds',
    category: 'Heritage Estate',
    priceValue: 12.0,
    priceDisplay: '£12.0M',
    priceTier: 'tier2',
    beds: '7 Beds',
    sqft: '10,500 sq.ft',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
    description: 'Grade-II listed honey-stone manor set on 45 rolling private acres with equestrian facilities.'
  },
  {
    id: 'uk-3',
    country: 'uk',
    title: 'Cheyne Walk Riverside Mansion',
    location: 'Chelsea',
    city: 'Chelsea',
    category: 'Heritage Estate',
    priceValue: 21.0,
    priceDisplay: '£21.0M',
    priceTier: 'tier3',
    beds: '6 Beds',
    sqft: '8,200 sq.ft',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    description: 'Historic Georgian townhome facing River Thames with landscaped walled garden and private garage.'
  },
  {
    id: 'uk-4',
    country: 'uk',
    title: 'Mayfair Mews House',
    location: 'London',
    city: 'London',
    category: 'Luxury Villa',
    priceValue: 7.9,
    priceDisplay: '£7.9M',
    priceTier: 'tier1',
    beds: '3 Beds',
    sqft: '3,200 sq.ft',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
    description: 'Discreet cobblestone mews home renovated to museum-quality standards in heart of Mayfair.'
  },
  {
    id: 'uk-5',
    country: 'uk',
    title: 'The Battersea Sky Penthouse',
    location: 'London',
    city: 'London',
    category: 'Penthouse',
    priceValue: 14.8,
    priceDisplay: '£14.8M',
    priceTier: 'tier2',
    beds: '4 Beds',
    sqft: '5,100 sq.ft',
    image: 'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1200&q=80',
    description: 'Direct Thames views perched atop iconic Battersea development with wrap-around glass terrace.'
  },
  {
    id: 'uk-6',
    country: 'uk',
    title: 'Surrey Hills Wentworth Estate',
    location: 'London',
    city: 'London',
    category: 'Luxury Villa',
    priceValue: 9.5,
    priceDisplay: '£9.5M',
    priceTier: 'tier1',
    beds: '5 Beds',
    sqft: '8,000 sq.ft',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
    description: 'Private gated golf compound with indoor pool, steam room, and direct access to fairway.'
  },

  // --- CANADA (6 Properties) ---
  {
    id: 'ca-1',
    country: 'ca',
    title: 'The Bridle Path French Chateau',
    location: 'Toronto',
    city: 'Toronto',
    category: 'Heritage Estate',
    priceValue: 17.5,
    priceDisplay: '$17.5M CAD',
    priceTier: 'tier3',
    beds: '6 Beds',
    sqft: '14,500 sq.ft',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
    description: 'Limestone estate in Toronto Millionaires Row with indoor ballroom, indoor pool, and wine vault.'
  },
  {
    id: 'ca-2',
    country: 'ca',
    title: 'West Vancouver Oceanfront Cliffhouse',
    location: 'Vancouver',
    city: 'Vancouver',
    category: 'Luxury Villa',
    priceValue: 13.8,
    priceDisplay: '$13.8M CAD',
    priceTier: 'tier2',
    beds: '5 Beds',
    sqft: '7,800 sq.ft',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    description: 'Cantilevered architectural glass residence offering unobstructed views of English Bay.'
  },
  {
    id: 'ca-3',
    country: 'ca',
    title: 'Yorkville Four Seasons Penthouse',
    location: 'Toronto',
    city: 'Toronto',
    category: 'Penthouse',
    priceValue: 8.9,
    priceDisplay: '$8.9M CAD',
    priceTier: 'tier1',
    beds: '3 Beds',
    sqft: '4,200 sq.ft',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    description: 'Hotel-serviced penthouse in prime Yorkville with bespoke marble baths and 11-foot ceilings.'
  },
  {
    id: 'ca-4',
    country: 'ca',
    title: 'Golden Square Mile Heritage Manor',
    location: 'Montreal',
    city: 'Montreal',
    category: 'Heritage Estate',
    priceValue: 7.5,
    priceDisplay: '$7.5M CAD',
    priceTier: 'tier1',
    beds: '6 Beds',
    sqft: '8,200 sq.ft',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    description: 'Historic Mont-Royal stone mansion featuring hand-carved millwork and modern glass extension.'
  },
  {
    id: 'ca-5',
    country: 'ca',
    title: 'Shaughnessy Classical Residence',
    location: 'Vancouver',
    city: 'Vancouver',
    category: 'Luxury Villa',
    priceValue: 11.2,
    priceDisplay: '$11.2M CAD',
    priceTier: 'tier2',
    beds: '5 Beds',
    sqft: '6,900 sq.ft',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
    description: 'First Shaughnessy estate set on expansive manicured grounds with heated stone driveway.'
  },
  {
    id: 'ca-6',
    country: 'ca',
    title: 'Outremont Forest Villa',
    location: 'Montreal',
    city: 'Montreal',
    category: 'Luxury Villa',
    priceValue: 6.8,
    priceDisplay: '$6.8M CAD',
    priceTier: 'tier1',
    beds: '4 Beds',
    sqft: '5,500 sq.ft',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
    description: 'Serene contemporary estate integrated seamlessly into Mount Royal natural forestry.'
  },

  // --- AUSTRALIA (6 Properties) ---
  {
    id: 'au-1',
    country: 'au',
    title: 'Point Piper Harbourfront Pavilion',
    location: 'Sydney',
    city: 'Sydney',
    category: 'Luxury Villa',
    priceValue: 31,
    priceDisplay: '$31.0M AUD',
    priceTier: 'tier3',
    beds: '5 Beds',
    sqft: '9,200 sq.ft',
    image: 'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1200&q=80',
    description: 'Direct deep-water harbour frontage overlooking Sydney Harbour Bridge and Opera House.'
  },
  {
    id: 'au-2',
    country: 'au',
    title: 'Toorak Georgian Botanical Manor',
    location: 'Melbourne',
    city: 'Melbourne',
    category: 'Heritage Estate',
    priceValue: 14.5,
    priceDisplay: '$14.5M AUD',
    priceTier: 'tier2',
    beds: '6 Beds',
    sqft: '10,000 sq.ft',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    description: 'Prestigious Toorak cul-de-sac residence with tennis court, pavilion, and temperature cellar.'
  },
  {
    id: 'au-3',
    country: 'au',
    title: 'Main Beach Oceanfront Penthouse',
    location: 'Gold Coast',
    city: 'Gold Coast',
    category: 'Penthouse',
    priceValue: 8.8,
    priceDisplay: '$8.8M AUD',
    priceTier: 'tier1',
    beds: '4 Beds',
    sqft: '6,200 sq.ft',
    image: 'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1200&q=80',
    description: 'Uninterrupted Pacific Ocean panorama with private sky-deck pool and private boat berth.'
  },
  {
    id: 'au-4',
    country: 'au',
    title: 'Darling Point Sky Residence',
    location: 'Sydney',
    city: 'Sydney',
    category: 'Apartment',
    priceValue: 12.2,
    priceDisplay: '$12.2M AUD',
    priceTier: 'tier2',
    beds: '3 Beds',
    sqft: '4,100 sq.ft',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    description: 'Bespoke European renovation overlooking yacht marina with private double garage.'
  },
  {
    id: 'au-5',
    country: 'au',
    title: 'South Yarra Minimalist Masterpiece',
    location: 'Melbourne',
    city: 'Melbourne',
    category: 'Luxury Villa',
    priceValue: 9.1,
    priceDisplay: '$9.1M AUD',
    priceTier: 'tier1',
    beds: '4 Beds',
    sqft: '5,800 sq.ft',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    description: 'Architect-designed concrete and glass sculpture walking distance to Royal Botanic Gardens.'
  },
  {
    id: 'au-6',
    country: 'au',
    title: 'Sovereign Islands Waterfront Haven',
    location: 'Gold Coast',
    city: 'Gold Coast',
    category: 'Luxury Villa',
    priceValue: 16.5,
    priceDisplay: '$16.5M AUD',
    priceTier: 'tier3',
    beds: '6 Beds',
    sqft: '11,000 sq.ft',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    description: 'Guard-gated island estate engineered for superyacht mooring with 25-meter lap pool.'
  },

  // --- SINGAPORE (6 Properties) ---
  {
    id: 'sg-1',
    country: 'sg',
    title: 'Nassim Road Good Class Bungalow (GCB)',
    location: 'Nassim',
    city: 'Nassim',
    category: 'Luxury Villa',
    priceValue: 35,
    priceDisplay: 'S$35.0M',
    priceTier: 'tier3',
    beds: '6 Beds',
    sqft: '14,000 sq.ft',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    description: 'Singapores most prestigious embassy address set amidst dense private jungle and koi streams.'
  },
  {
    id: 'sg-2',
    country: 'sg',
    title: 'Sentosa Cove Oceanfront Berth Villa',
    location: 'Sentosa Cove',
    city: 'Sentosa Cove',
    category: 'Luxury Villa',
    priceValue: 18.2,
    priceDisplay: 'S$18.2M',
    priceTier: 'tier3',
    beds: '5 Beds',
    sqft: '8,500 sq.ft',
    image: 'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1200&q=80',
    description: 'Only location in Singapore where foreign nationals can acquire titled luxury waterfront land.'
  },
  {
    id: 'sg-3',
    country: 'sg',
    title: 'The Marq on Paterson Hill',
    location: 'Orchard',
    city: 'Orchard',
    category: 'Apartment',
    priceValue: 13.5,
    priceDisplay: 'S$13.5M',
    priceTier: 'tier2',
    beds: '4 Beds',
    sqft: '6,300 sq.ft',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    description: 'Private 15-meter cantilevered lap pool built directly into the living room balcony.'
  },
  {
    id: 'sg-4',
    country: 'sg',
    title: 'Sculptura Ardmore Super Penthouse',
    location: 'Orchard',
    city: 'Orchard',
    category: 'Penthouse',
    priceValue: 24.0,
    priceDisplay: 'S$24.0M',
    priceTier: 'tier3',
    beds: '5 Beds',
    sqft: '9,200 sq.ft',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    description: 'Commanding top 3 floors of Ardmore Park with private sky gym, private garage elevator.'
  },
  {
    id: 'sg-5',
    country: 'sg',
    title: 'Seven Palms Coral Villa',
    location: 'Sentosa Cove',
    city: 'Sentosa Cove',
    category: 'Apartment',
    priceValue: 9.5,
    priceDisplay: 'S$9.5M',
    priceTier: 'tier1',
    beds: '3 Beds',
    sqft: '4,100 sq.ft',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    description: 'Low-rise beachfront condominium designed by Kerry Hill directly fronting South China Sea.'
  },
  {
    id: 'sg-6',
    country: 'sg',
    title: 'Cluny Hill Architectural Bungalow',
    location: 'Nassim',
    city: 'Nassim',
    category: 'Luxury Villa',
    priceValue: 28.0,
    priceDisplay: 'S$28.0M',
    priceTier: 'tier3',
    beds: '5 Beds',
    sqft: '11,000 sq.ft',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    description: 'Adjacent to Singapore Botanic Gardens (UNESCO Heritage) with geothermal cooling.'
  },

  // --- FRANCE (6 Properties) ---
  {
    id: 'fr-1',
    country: 'fr',
    title: 'Villa Bel Horizon Cap d\'Antibes',
    location: 'French Riviera',
    city: 'French Riviera',
    category: 'Luxury Villa',
    priceValue: 22.5,
    priceDisplay: '€22.5M',
    priceTier: 'tier3',
    beds: '7 Beds',
    sqft: '9,800 sq.ft',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
    description: 'Legendary Belle Époque mansion with private Mediterranean sea access, helipad, and guest cottages.'
  },
  {
    id: 'fr-2',
    country: 'fr',
    title: 'Avenue Montaigne Haussmannian Jewel',
    location: 'Paris',
    city: 'Paris',
    category: 'Apartment',
    priceValue: 12.8,
    priceDisplay: '€12.8M',
    priceTier: 'tier2',
    beds: '4 Beds',
    sqft: '4,900 sq.ft',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    description: 'Direct Eiffel Tower views in Golden Triangle featuring 19th-century gilt ceilings and parquet floors.'
  },
  {
    id: 'fr-3',
    country: 'fr',
    title: 'Les Parcs de Saint-Tropez Waterfront',
    location: 'Saint-Tropez',
    city: 'Saint-Tropez',
    category: 'Luxury Villa',
    priceValue: 26.0,
    priceDisplay: '€26.0M',
    priceTier: 'tier3',
    beds: '6 Beds',
    sqft: '8,500 sq.ft',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    description: 'Ultra-exclusive private domain in Saint-Tropez with 24/7 armed security and private mooring.'
  },
  {
    id: 'fr-4',
    country: 'fr',
    title: 'Place des Vosges Heritage Hôtel Particulier',
    location: 'Paris',
    city: 'Paris',
    category: 'Heritage Estate',
    priceValue: 16.5,
    priceDisplay: '€16.5M',
    priceTier: 'tier3',
    beds: '5 Beds',
    sqft: '6,200 sq.ft',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
    description: '17th-century private mansion in Paris oldest planned square with private courtyard.'
  },
  {
    id: 'fr-5',
    country: 'fr',
    title: 'Cannes Croisette Sky Terrace',
    location: 'French Riviera',
    city: 'French Riviera',
    category: 'Penthouse',
    priceValue: 8.5,
    priceDisplay: '€8.5M',
    priceTier: 'tier1',
    beds: '3 Beds',
    sqft: '3,800 sq.ft',
    image: 'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1200&q=80',
    description: 'Frontline panoramic sea views overlooking the Palais des Festivals with private rooftop jacuzzi.'
  },
  {
    id: 'fr-6',
    country: 'fr',
    title: 'Ramatuelle Pine Forest Bastide',
    location: 'Saint-Tropez',
    city: 'Saint-Tropez',
    category: 'Luxury Villa',
    priceValue: 9.8,
    priceDisplay: '€9.8M',
    priceTier: 'tier1',
    beds: '5 Beds',
    sqft: '5,900 sq.ft',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
    description: 'Authentic stone country estate overlooking Pampelonne Beach with olive groves.'
  },

  // --- GERMANY (6 Properties) ---
  {
    id: 'de-1',
    country: 'de',
    title: 'Lake Starnberg Grand Shore Estate',
    location: 'Lake Starnberg',
    city: 'Lake Starnberg',
    category: 'Heritage Estate',
    priceValue: 18.0,
    priceDisplay: '€18.0M',
    priceTier: 'tier3',
    beds: '7 Beds',
    sqft: '12,000 sq.ft',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
    description: 'Rare private lakefront access on Lake Starnberg with private boathouse and Alpine vistas.'
  },
  {
    id: 'de-2',
    country: 'de',
    title: 'Bogenhausen Bauhaus Villa',
    location: 'Munich',
    city: 'Munich',
    category: 'Luxury Villa',
    priceValue: 12.5,
    priceDisplay: '€12.5M',
    priceTier: 'tier2',
    beds: '5 Beds',
    sqft: '7,500 sq.ft',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    description: 'Munich premier diplomatic quarter. Architectural villa with geothermal energy and indoor pool.'
  },
  {
    id: 'de-3',
    country: 'de',
    title: 'Grunewald Forest Diplomatic Residence',
    location: 'Berlin',
    city: 'Berlin',
    category: 'Luxury Villa',
    priceValue: 9.2,
    priceDisplay: '€9.2M',
    priceTier: 'tier1',
    beds: '6 Beds',
    sqft: '8,400 sq.ft',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    description: 'Peaceful villa in Berlins historic billionaire forest with secure gated motor court.'
  },
  {
    id: 'de-4',
    country: 'de',
    title: 'Mitte Industrial Rooftop Penthouse',
    location: 'Berlin',
    city: 'Berlin',
    category: 'Penthouse',
    priceValue: 6.8,
    priceDisplay: '€6.8M',
    priceTier: 'tier1',
    beds: '3 Beds',
    sqft: '4,600 sq.ft',
    image: 'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1200&q=80',
    description: 'Dramatic loft penthouse with 360-degree Berlin TV Tower views and private elevator.'
  },
  {
    id: 'de-5',
    country: 'de',
    title: 'Nymphenburg Canal Palace Residence',
    location: 'Munich',
    city: 'Munich',
    category: 'Heritage Estate',
    priceValue: 14.8,
    priceDisplay: '€14.8M',
    priceTier: 'tier2',
    beds: '5 Beds',
    sqft: '9,100 sq.ft',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    description: 'Historic villa directly overlooking the royal palace canal with protected private parklands.'
  },
  {
    id: 'de-6',
    country: 'de',
    title: 'Tutzing Alpine Panorama Villa',
    location: 'Lake Starnberg',
    city: 'Lake Starnberg',
    category: 'Luxury Villa',
    priceValue: 11.5,
    priceDisplay: '€11.5M',
    priceTier: 'tier2',
    beds: '5 Beds',
    sqft: '6,800 sq.ft',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
    description: 'Contemporary eco-mansion with floor-to-ceiling glass capturing both lake and Zugspitze peak.'
  },

  // --- SWITZERLAND (6 Properties) ---
  {
    id: 'ch-1',
    country: 'ch',
    title: 'Cologny Waterfront Estate',
    location: 'Geneva',
    city: 'Geneva',
    category: 'Luxury Villa',
    priceValue: 28.0,
    priceDisplay: 'CHF 28.0M',
    priceTier: 'tier3',
    beds: '6 Beds',
    sqft: '11,000 sq.ft',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    description: 'Prestigious Cologny hillside overlooking Lake Geneva and the Jet d\'Eau with private dock.'
  },
  {
    id: 'ch-2',
    country: 'ch',
    title: 'Badrutt\'s Way Alpine Chalet',
    location: 'St. Moritz',
    city: 'St. Moritz',
    category: 'Heritage Estate',
    priceValue: 24.5,
    priceDisplay: 'CHF 24.5M',
    priceTier: 'tier3',
    beds: '7 Beds',
    sqft: '9,500 sq.ft',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
    description: 'Exclusive ski-in ski-out timber and stone chalet with wellness spa, heated indoor pool, and ski lounge.'
  },
  {
    id: 'ch-3',
    country: 'ch',
    title: 'Zürichberg Gold Coast Pavilion',
    location: 'Zurich',
    city: 'Zurich',
    category: 'Luxury Villa',
    priceValue: 15.8,
    priceDisplay: 'CHF 15.8M',
    priceTier: 'tier3',
    beds: '5 Beds',
    sqft: '7,800 sq.ft',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    description: 'High above Zurich city with panorama of Lake Zurich, infinity pool, and underground 6-car gallery.'
  },
  {
    id: 'ch-4',
    country: 'ch',
    title: 'Old Town Geneva Duplex Penthouse',
    location: 'Geneva',
    city: 'Geneva',
    category: 'Penthouse',
    priceValue: 9.8,
    priceDisplay: 'CHF 9.8M',
    priceTier: 'tier1',
    beds: '4 Beds',
    sqft: '4,800 sq.ft',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    description: 'Exquisitely preserved historic beamed residence minutes from banking district and luxury boutiques.'
  },
  {
    id: 'ch-5',
    country: 'ch',
    title: 'Suvretta Hill Top Residence',
    location: 'St. Moritz',
    city: 'St. Moritz',
    category: 'Luxury Villa',
    priceValue: 14.0,
    priceDisplay: 'CHF 14.0M',
    priceTier: 'tier2',
    beds: '5 Beds',
    sqft: '6,900 sq.ft',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
    description: 'Situated on the Suvretta corridor with direct ski access and private pine forest.'
  },
  {
    id: 'ch-6',
    country: 'ch',
    title: 'Küsnacht Lakefront Villa',
    location: 'Zurich',
    city: 'Zurich',
    category: 'Luxury Villa',
    priceValue: 11.2,
    priceDisplay: 'CHF 11.2M',
    priceTier: 'tier2',
    beds: '4 Beds',
    sqft: '5,500 sq.ft',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
    description: 'Prime Zurich Gold Coast address with private stone pier, sauna, and sun terrace.'
  },

  // --- JAPAN (6 Properties) ---
  {
    id: 'jp-1',
    country: 'jp',
    title: 'Minami-Aoyama Glass Sanctuary',
    location: 'Tokyo',
    city: 'Tokyo',
    category: 'Luxury Villa',
    priceValue: 16.5,
    priceDisplay: '¥2.4 Billion',
    priceTier: 'tier3',
    beds: '4 Beds',
    sqft: '6,200 sq.ft',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    description: 'Custom contemporary freestanding residence in Tokyo fashion capital with private bamboo courtyard.'
  },
  {
    id: 'jp-2',
    country: 'jp',
    title: 'Niseko Hanazono Ski Chalet',
    location: 'Niseko',
    city: 'Niseko',
    category: 'Luxury Villa',
    priceValue: 12.0,
    priceDisplay: '¥1.8 Billion',
    priceTier: 'tier2',
    beds: '5 Beds',
    sqft: '7,400 sq.ft',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    description: 'Ski-in ski-out modern timber masterpiece with natural onsen hot spring bath and Mount Yotei views.'
  },
  {
    id: 'jp-3',
    country: 'jp',
    title: 'Higashiyama Heritage Sukiya Estate',
    location: 'Kyoto',
    city: 'Kyoto',
    category: 'Heritage Estate',
    priceValue: 14.5,
    priceDisplay: '¥2.1 Billion',
    priceTier: 'tier2',
    beds: '5 Beds',
    sqft: '8,000 sq.ft',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
    description: 'Century-old restored master estate adjacent to Nanzen-ji temple with cascading stream garden.'
  },
  {
    id: 'jp-4',
    country: 'jp',
    title: 'Toranomon Hills Tower Penthouse',
    location: 'Tokyo',
    city: 'Tokyo',
    category: 'Penthouse',
    priceValue: 22.0,
    priceDisplay: '¥3.2 Billion',
    priceTier: 'tier3',
    beds: '4 Beds',
    sqft: '5,500 sq.ft',
    image: 'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1200&q=80',
    description: 'Soaring over Tokyo Tower with Hyatt Andaz luxury hotel services and private sky lounge.'
  },
  {
    id: 'jp-5',
    country: 'jp',
    title: 'Kamo River View Kyoto Residence',
    location: 'Kyoto',
    city: 'Kyoto',
    category: 'Apartment',
    priceValue: 7.8,
    priceDisplay: '¥1.1 Billion',
    priceTier: 'tier1',
    beds: '3 Beds',
    sqft: '3,400 sq.ft',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    description: 'Rare frontline view of Kamo River and Higashiyama mountains with Hinoki wood baths.'
  },
  {
    id: 'jp-6',
    country: 'jp',
    title: 'Hirafu Grand Lodge',
    location: 'Niseko',
    city: 'Niseko',
    category: 'Luxury Villa',
    priceValue: 8.9,
    priceDisplay: '¥1.3 Billion',
    priceTier: 'tier1',
    beds: '4 Beds',
    sqft: '5,000 sq.ft',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
    description: 'Expansive private ski lodge walking distance to Hirafu gondola with outdoor stone onsen.'
  }
];

// Country Meta Mapping (Flags, Display Names, Locations)
const COUNTRY_META = {
  all: {
    name: 'All Registered Portfolios',
    flag: '🌍',
    currency: 'Multi-Currency',
    priceLabels: {
      tier1: 'Under ₹10 Cr / $10M',
      tier2: '₹10 - ₹15 Cr / $10M - $15M',
      tier3: 'Above ₹15 Cr / $15M+'
    },
    locations: ['Bangalore', 'Mumbai', 'Delhi NCR', 'Dubai', 'London', 'New York', 'Paris', 'California', 'Sydney', 'Tokyo', 'Zurich']
  },
  in: {
    name: 'India',
    flag: '🇮🇳',
    currency: '₹ INR (Cr)',
    priceLabels: {
      tier1: 'Under ₹10 Cr',
      tier2: '₹10 - ₹15 Cr',
      tier3: 'Above ₹15 Cr'
    },
    locations: ['Worli Mumbai', 'Bandra', 'Assagao Goa', 'Whitefield Bengaluru', 'Gurgaon NCR', 'Delhi NCR']
  },
  ae: {
    name: 'UAE',
    flag: '🇦🇪',
    currency: 'AED',
    priceLabels: {
      tier1: 'Under AED 10M',
      tier2: 'AED 10M - 15M',
      tier3: 'Above AED 15M+'
    },
    locations: ['Palm Jumeirah', 'Downtown Dubai', 'Emirates Hills', 'Saadiyat Island', 'Dubai Marina', 'Al Barari']
  },
  us: {
    name: 'USA',
    flag: '🇺🇸',
    currency: '$ USD',
    priceLabels: {
      tier1: 'Under $10M',
      tier2: '$10M - $15M',
      tier3: 'Above $15M+'
    },
    locations: ['California', 'New York', 'Texas', 'Florida']
  },
  uk: {
    name: 'United Kingdom',
    flag: '🇬🇧',
    currency: '£ GBP',
    priceLabels: {
      tier1: 'Under £10M',
      tier2: '£10M - £15M',
      tier3: 'Above £15M+'
    },
    locations: ['London', 'Cotswolds', 'Chelsea']
  },
  ca: {
    name: 'Canada',
    flag: '🇨🇦',
    currency: '$ CAD',
    priceLabels: {
      tier1: 'Under $10M CAD',
      tier2: '$10M - $15M CAD',
      tier3: 'Above $15M CAD+'
    },
    locations: ['Toronto', 'Vancouver', 'Montreal']
  },
  au: {
    name: 'Australia',
    flag: '🇦🇺',
    currency: '$ AUD',
    priceLabels: {
      tier1: 'Under $10M AUD',
      tier2: '$10M - $15M AUD',
      tier3: 'Above $15M AUD+'
    },
    locations: ['Sydney', 'Melbourne', 'Gold Coast']
  },
  sg: {
    name: 'Singapore',
    flag: '🇸🇬',
    currency: 'S$ SGD',
    priceLabels: {
      tier1: 'Under S$10M',
      tier2: 'S$10M - S$15M',
      tier3: 'Above S$15M+'
    },
    locations: ['Nassim', 'Sentosa Cove', 'Orchard']
  },
  fr: {
    name: 'France',
    flag: '🇫🇷',
    currency: '€ EUR',
    priceLabels: {
      tier1: 'Under €10M',
      tier2: '€10M - €15M',
      tier3: 'Above €15M+'
    },
    locations: ['Paris', 'French Riviera', 'Saint-Tropez']
  },
  de: {
    name: 'Germany',
    flag: '🇩🇪',
    currency: '€ EUR',
    priceLabels: {
      tier1: 'Under €10M',
      tier2: '€10M - €15M',
      tier3: 'Above €15M+'
    },
    locations: ['Munich', 'Berlin', 'Lake Starnberg']
  },
  ch: {
    name: 'Switzerland',
    flag: '🇨🇭',
    currency: 'CHF',
    priceLabels: {
      tier1: 'Under CHF 10M',
      tier2: 'CHF 10M - 15M',
      tier3: 'Above CHF 15M+'
    },
    locations: ['Geneva', 'Zurich', 'St. Moritz']
  },
  jp: {
    name: 'Japan',
    flag: '🇯🇵',
    currency: '¥ JPY',
    priceLabels: {
      tier1: 'Under ¥1.5B',
      tier2: '¥1.5B - ¥2.0B',
      tier3: 'Above ¥2.0B+'
    },
    locations: ['Tokyo', 'Kyoto', 'Niseko']
  }
};

// 2. Favorites Persistence using LocalStorage & Saved Drawer Handlers
function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem('prime_saved_properties') || '[]');
  } catch (e) {
    return [];
  }
}

function updateSavedCountBadge() {
  const favs = getFavorites();
  const badges = document.querySelectorAll('#savedCountBadge, .saved-badge, #savedDrawerCount');
  badges.forEach(b => {
    b.textContent = favs.length;
  });
}

function toggleFavorite(id, e) {
  if (e) e.stopPropagation();
  let favs = getFavorites();
  const strId = String(id);
  const idx = favs.findIndex(item => String(item) === strId);
  if (idx > -1) {
    favs.splice(idx, 1);
  } else {
    favs.push(strId);
  }
  localStorage.setItem('prime_saved_properties', JSON.stringify(favs));
  
  // Update button visual
  const btns = document.querySelectorAll(`[data-fav-id="${id}"]`);
  btns.forEach(btn => {
    const isNowFav = favs.some(item => String(item) === strId);
    btn.classList.toggle('active', isNowFav);
    const icon = btn.querySelector('i');
    if (icon) {
      icon.style.color = isNowFav ? '#FFDF73' : '';
    }
  });
  updateSavedCountBadge();
  if (typeof renderSavedDrawerItems === 'function') {
    renderSavedDrawerItems();
  }
}

function openSavedDrawer() {
  const drawer = document.getElementById('savedDrawerOverlay');
  if (drawer) {
    renderSavedDrawerItems();
    drawer.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeSavedDrawer(e) {
  if (e && e.target && e.target.id !== 'savedDrawerOverlay' && !e.target.closest('.saved-drawer-close')) return;
  const drawer = document.getElementById('savedDrawerOverlay');
  if (drawer) {
    drawer.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function clearAllSavedProperties() {
  localStorage.setItem('prime_saved_properties', JSON.stringify([]));
  const btns = document.querySelectorAll('.property-fav-btn');
  btns.forEach(btn => {
    btn.classList.remove('active');
    const icon = btn.querySelector('i');
    if (icon) icon.style.color = '';
  });
  updateSavedCountBadge();
  renderSavedDrawerItems();
}

function renderSavedDrawerItems() {
  const container = document.getElementById('savedDrawerList');
  if (!container) return;
  
  const favs = getFavorites();
  const countBadge = document.getElementById('savedDrawerCount');
  if (countBadge) countBadge.textContent = favs.length;

  if (favs.length === 0) {
    container.innerHTML = `
      <div class="saved-drawer-empty">
        <i class="fas fa-bookmark"></i>
        <h4>No Saved Properties Yet</h4>
        <p>Click the bookmark icon on any property card to save it to your private collection.</p>
        <button type="button" class="btn-outline" style="margin-top: 1.5rem; padding: 0.65rem 1.4rem; border-radius: 999px;" onclick="closeSavedDrawer()">
          <i class="fas fa-compass"></i> Explore Properties
        </button>
      </div>
    `;
    return;
  }

  // Find saved property objects from AURELIA_PROPERTIES or fallback
  const savedList = [];
  favs.forEach(favId => {
    const strFavId = String(favId);
    let prop = AURELIA_PROPERTIES.find(p => String(p.id) === strFavId || String(p.rawDbId) === strFavId);
    if (!prop && typeof propertiesData !== 'undefined' && Array.isArray(propertiesData)) {
      const pData = propertiesData.find(p => String(p.id) === strFavId);
      if (pData) {
        prop = {
          id: String(pData.id),
          title: pData.title,
          location: pData.location,
          priceDisplay: pData.price,
          image: pData.image
        };
      }
    }
    if (prop) {
      savedList.push(prop);
    }
  });

  if (savedList.length === 0) {
    container.innerHTML = `
      <div class="saved-drawer-empty">
        <i class="fas fa-bookmark"></i>
        <h4>${favs.length} Saved Collection Item${favs.length > 1 ? 's' : ''}</h4>
        <p>Your saved estates are stored. Browse our catalog to add or view more residences.</p>
        <button type="button" class="btn-outline" style="margin-top: 1.5rem; padding: 0.65rem 1.4rem; border-radius: 999px;" onclick="closeSavedDrawer()">
          <i class="fas fa-compass"></i> Explore Properties
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = savedList.map(p => `
    <div class="saved-drawer-item" onclick="openPropertyInquiryModal('${p.id}'); closeSavedDrawer();" style="cursor: pointer;" title="Click to view details">
      <img src="${p.image || NO_IMAGE_PLACEHOLDER_SVG}" alt="${p.title}" onerror="this.onerror=null;this.src=NO_IMAGE_PLACEHOLDER_SVG;">
      <div class="saved-drawer-item-info">
        <div class="saved-drawer-item-title">${p.title}</div>
        <div class="saved-drawer-item-loc"><i class="fas fa-location-dot"></i> ${p.location}</div>
        <div class="saved-drawer-item-price">${p.priceDisplay || p.price || ''}</div>
      </div>
      <button class="saved-drawer-item-remove" onclick="event.stopPropagation(); toggleFavorite('${p.id}', event);" title="Remove from collection">
        <i class="fas fa-trash-alt"></i>
      </button>
    </div>
  `).join('');
}

// 3. Welcome Page Logic (index.html)
function initWelcomePage() {
  const ctaBtn = document.getElementById('viewPropertiesCta');
  const countrySelect = document.getElementById('targetCountrySelect');

  if (ctaBtn && countrySelect) {
    ctaBtn.addEventListener('click', () => {
      const selected = countrySelect.value;
      if (selected) {
        window.location.href = `properties.html?country=${selected}`;
      }
    });

    countrySelect.addEventListener('change', (e) => {
      if (e.target.value) {
        // Optional smooth trigger
      }
    });
  }

  // Mobile menu toggle
  initMobileMenu();
}

const NO_IMAGE_PLACEHOLDER_SVG = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="#243023"/><stop offset="100%" stop-color="#141C14"/>' +
    '</linearGradient></defs>' +
    '<rect width="800" height="500" fill="url(#g)"/>' +
    '<rect x="28" y="28" width="744" height="444" rx="18" fill="none" stroke="#C28B52" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="8 8"/>' +
    '<g fill="none" stroke="#C28B52" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" transform="translate(340,175)">' +
      '<rect x="0" y="10" width="120" height="90" rx="10" stroke-opacity="0.85"/>' +
      '<circle cx="36" cy="40" r="9" fill="#C28B52" fill-opacity="0.8"/>' +
      '<path d="M10 86 L44 54 L70 76 L92 58 L112 86"/>' +
    '</g>' +
    '<text x="400" y="325" text-anchor="middle" fill="#F3F5EE" font-family="Georgia,serif" font-size="24" font-weight="700">No Property Images Available</text>' +
    '<text x="400" y="358" text-anchor="middle" fill="#CBD5E1" font-family="Arial,sans-serif" font-size="15">Photos have not been uploaded by the owner yet</text>' +
  '</svg>'
);

function normalizePropertyImageUrl(rawUrl) {
  if (!rawUrl) return '';
  let url = String(rawUrl).trim().replace(/\\/g, '/');
  if (!url) return '';
  if (/^(https?:|data:|blob:|\/\/)/i.test(url)) return url;
  url = url.replace(/^\/?static\/(images|uploads)\//i, '/$1/');
  if (/^(images|uploads)\//i.test(url)) url = '/' + url;
  if (!url.startsWith('/')) url = '/uploads/' + url;
  if (!/%[0-9A-Fa-f]{2}/.test(url)) {
    url = encodeURI(url);
  }
  url = url.replace(/#/g, '%23');
  return url;
}

function extractPropertyImages(prop) {
  if (!prop) return [];
  const rawList = [];
  if (Array.isArray(prop.images) && prop.images.length > 0) {
    const sorted = [...prop.images].sort((a, b) => {
      const ap = (a && typeof a === 'object' && a.is_primary) ? 0 : 1;
      const bp = (b && typeof b === 'object' && b.is_primary) ? 0 : 1;
      return ap - bp;
    });
    sorted.forEach(item => {
      const candidate = (item && typeof item === 'object') ? (item.image_url || item.url) : item;
      const norm = normalizePropertyImageUrl(candidate);
      if (norm) rawList.push(norm);
    });
  }
  if (Array.isArray(prop.image_urls)) {
    prop.image_urls.forEach(u => {
      const norm = normalizePropertyImageUrl(u);
      if (norm) rawList.push(norm);
    });
  }
  const singleField = prop.primary_image || prop.image_url;
  if (rawList.length === 0 && singleField) {
    const norm = normalizePropertyImageUrl(singleField);
    if (norm) rawList.push(norm);
  }
  if (rawList.length === 0 && !prop.isDbProperty && prop.image) {
    const norm = normalizePropertyImageUrl(prop.image);
    if (norm) rawList.push(norm);
  }
  return Array.from(new Set(rawList));
}

// Helper to transform database properties from MySQL into Aurelia card models
function mapDbPropertyToAurelia(p) {
  const locHelper = window.PrimeLocationHelper || null;
  const city = (p.city || '').trim();
  const rawState = (p.state || '').trim();
  const locality = (p.locality || '').trim();
  const addr = (p.address || '').trim();
  const zipCode = (p.zip_code || '').trim();

  // Strictly use saved country; if null on legacy DB row, infer ONLY from explicit country code or unambiguous state (never from city name alone).
  let country = locHelper ? (locHelper.normalizeCountryCode(p.country) || null) : ((p.country || '').trim().toLowerCase() || null);
  const stateLower = rawState.toLowerCase();
  const stateUpper = rawState.toUpperCase();
  if (!country && rawState) {
    const explicitStateCountryMap = {
      IN: 'in', AE: 'ae', US: 'us', UK: 'uk', GB: 'uk', CA: 'ca', AU: 'au', SG: 'sg', FR: 'fr', DE: 'de', CH: 'ch', JP: 'jp',
      FL: 'us', TX: 'us', NY: 'us', COLORADO: 'us', CALIFORNIA: 'us', TEXAS: 'us', 'NEW YORK': 'us', 'GRAUBÜNDEN': 'ch'
    };
    if (explicitStateCountryMap[stateUpper]) {
      country = explicitStateCountryMap[stateUpper];
    } else if (locHelper) {
      const inCfg = locHelper.getCountryConfig('in');
      const normInState = locHelper.normalizeState('in', rawState);
      if (inCfg && inCfg.states && inCfg.states.some(s => s.toLowerCase() === normInState.toLowerCase())) {
        country = 'in';
      }
    }
  }
  const state = (country && locHelper) ? locHelper.normalizeState(country, rawState) : rawState;

  // Price formatting
  const numPrice = Number(p.price) || 0;
  let priceDisplay = '';
  let priceTier = 'tier1';

  if (country === 'in') {
    if (numPrice >= 10000000) {
      priceDisplay = '₹' + (numPrice / 10000000).toFixed(2).replace(/\.00$/, '') + ' Cr';
      priceTier = numPrice >= 20000000 ? 'tier3' : (numPrice >= 10000000 ? 'tier2' : 'tier1');
    } else if (numPrice >= 100000) {
      priceDisplay = '₹' + (numPrice / 100000).toFixed(2).replace(/\.00$/, '') + ' Lakh';
      if (String(p.listing_type || '').toLowerCase() === 'rent') priceDisplay += '/mo';
      priceTier = 'tier1';
    } else {
      priceDisplay = '₹' + numPrice.toLocaleString('en-IN');
      if (String(p.listing_type || '').toLowerCase() === 'rent') priceDisplay += '/mo';
      priceTier = 'tier1';
    }
  } else if (country === 'us') {
    priceDisplay = '$' + numPrice.toLocaleString();
    priceTier = numPrice >= 15000000 ? 'tier3' : (numPrice >= 10000000 ? 'tier2' : 'tier1');
  } else if (country === 'ae') {
    priceDisplay = 'AED ' + numPrice.toLocaleString();
    priceTier = numPrice >= 15000000 ? 'tier3' : (numPrice >= 10000000 ? 'tier2' : 'tier1');
  } else if (country === 'uk') {
    priceDisplay = '£' + numPrice.toLocaleString();
    priceTier = numPrice >= 15000000 ? 'tier3' : (numPrice >= 10000000 ? 'tier2' : 'tier1');
  } else if (country === 'fr' || country === 'de') {
    priceDisplay = '€' + numPrice.toLocaleString();
    priceTier = numPrice >= 15000000 ? 'tier3' : (numPrice >= 10000000 ? 'tier2' : 'tier1');
  } else if (country === 'ch') {
    priceDisplay = 'CHF ' + numPrice.toLocaleString();
    priceTier = numPrice >= 15000000 ? 'tier3' : (numPrice >= 10000000 ? 'tier2' : 'tier1');
  } else if (country === 'jp') {
    priceDisplay = '¥' + numPrice.toLocaleString();
    priceTier = numPrice >= 1500000 ? 'tier3' : (numPrice >= 1000000 ? 'tier2' : 'tier1');
  } else {
    priceDisplay = '$' + numPrice.toLocaleString();
    priceTier = 'tier1';
  }

  // Image handling: preserve all actual owner-uploaded images (primary first), no random defaults
  const images = extractPropertyImages({
    images: p.images,
    image_urls: p.image_urls,
    isDbProperty: true
  });
  const image = images.length > 0 ? images[0] : NO_IMAGE_PLACEHOLDER_SVG;

  // Category
  let category = 'Luxury Villa';
  const rawType = (p.property_type || '').toUpperCase();
  const isOffice = rawType === 'OFFICE';
  const rawListing = (p.listing_type || '').toLowerCase();
  const titleLower = (p.title || '').toLowerCase();
  if (isOffice) {
    category = 'Private Office / Atelier';
  } else if (rawType === 'COMMERCIAL') {
    category = 'Commercial';
  } else if (titleLower.includes('penthouse') || rawListing.includes('penthouse')) {
    category = 'Penthouse';
  } else if (titleLower.includes('haven') || titleLower.includes('estate') || titleLower.includes('chateau') || titleLower.includes('manor') || rawListing.includes('estate')) {
    category = 'Heritage Estate';
  } else if (titleLower.includes('apartment') || titleLower.includes('loft') || titleLower.includes('suite') || rawListing.includes('apartment')) {
    category = 'Apartment';
  } else if (titleLower.includes('villa') || titleLower.includes('mansion') || titleLower.includes('pavilion')) {
    category = 'Luxury Villa';
  }

  // Location display
  const locParts = [];
  if (city) locParts.push(city);
  if (locality && (!city || locality.toLowerCase() !== city.toLowerCase())) locParts.push(locality);
  if (addr && !locParts.some(part => addr.toLowerCase().includes(part.toLowerCase()))) locParts.push(addr);
  const locDisplay = locParts.join(', ') || state || 'Prime Location';

  // Owner extraction
  const ownerName = p.owner_name || (p.owner ? (p.owner.name || p.owner.first_name) : '') || 'Admin Prime';
  const ownerEmail = p.owner_email || (p.owner ? p.owner.email : '') || '';

  const resolvedCarpetRaw = (p.carpet_area !== null && p.carpet_area !== undefined && p.carpet_area !== '')
    ? p.carpet_area
    : (isOffice ? p.area_sqft : null);
  const resolvedSbRaw = (p.super_builtup_area !== null && p.super_builtup_area !== undefined && p.super_builtup_area !== '')
    ? p.super_builtup_area
    : null;
  const resolvedPrimaryAreaRaw = resolvedSbRaw ?? resolvedCarpetRaw ?? p.area_sqft;
  const resolvedAreaNum = (resolvedPrimaryAreaRaw !== null && resolvedPrimaryAreaRaw !== undefined && resolvedPrimaryAreaRaw !== '')
    ? Number(resolvedPrimaryAreaRaw)
    : null;

  return {
    id: 'db-' + p.id,
    rawDbId: p.id,
    property_type: rawType || 'RESIDENTIAL',
    isOffice: isOffice,
    country: country,
    state: state,
    locality: locality,
    zip_code: zipCode,
    title: p.title || 'Prime Property',
    location: locDisplay,
    city: city || 'Prime City',
    category: category,
    listingType: getPropertyListingType({ listing_type: rawListing, priceDisplay: priceDisplay }),
    price: numPrice,
    priceValue: numPrice,
    priceDisplay: priceDisplay,
    priceTier: priceTier,
    beds: (isOffice || rawType === 'COMMERCIAL') ? null : (p.bedrooms ? p.bedrooms + ' BHK' : null),
    bathrooms: p.bathrooms ?? null,
    area_sqft: p.area_sqft ?? null,
    super_builtup_area: p.super_builtup_area ?? null,
    carpet_area: p.carpet_area ?? null,
    area_basis: p.area_basis || null,
    price_per_sqft: p.price_per_sqft ?? null,
    developer_name: p.developer_name || null,
    project_name: p.project_name || null,
    floor_number: p.floor_number || null,
    total_floors: p.total_floors ?? null,
    possession_status: p.possession_status || null,
    floor_info: p.floor_info || null,
    facing: p.facing || null,
    lifts_count: p.lifts_count ?? null,
    transaction_type: p.transaction_type || null,
    car_parking_count: p.car_parking_count ?? null,
    car_parking_type: p.car_parking_type || null,
    car_parking: p.car_parking || null,
    furnishing_status: p.furnishing_status || null,
    workstations: p.workstations ?? null,
    cabins: p.cabins ?? null,
    meeting_rooms: p.meeting_rooms ?? null,
    office_amenities: p.office_amenities || [],
    sqft: Number.isFinite(resolvedAreaNum) && resolvedAreaNum > 0 ? resolvedAreaNum.toLocaleString() + ' sq.ft' : '',
    image: image,
    images: images,
    hasRealImages: images.length > 0,
    description: p.description || '',
    owner_name: ownerName,
    owner_email: ownerEmail,
    owner_phone: p.owner_phone || '',
    foreignBuyerEligible: p.foreign_buyer_eligible !== false,
    isDbProperty: true
  };
}

function getPropertyListingType(item) {
  if (!item) return 'sale';
  const raw = String(item.listingType || item.listing_type || '').trim().toLowerCase();
  if (raw === 'rent' || raw === 'rental' || raw === 'lease') return 'rent';
  if (raw === 'both' || raw === 'rent_and_sale' || (raw.includes('rent') && raw.includes('sale'))) return 'both';
  if (raw === 'sale' || raw === 'buy') return 'sale';
  const priceText = String(item.priceDisplay || item.price || '').toLowerCase();
  if (priceText.includes('/mo') || priceText.includes('/ mo')) return 'rent';
  return 'sale';
}

// 4. Properties Page Logic (properties.html)
function initPropertiesPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const activeCountryKey = urlParams.get('country') || 'all';
  const countryMeta = COUNTRY_META[activeCountryKey] || COUNTRY_META['all'] || COUNTRY_META['in'];

  // DOM elements
  const activeTag = document.getElementById('activeCountryTag');
  const resultCounter = document.getElementById('resultCountDisplay');
  const locationInput = document.getElementById('searchLocation') || document.getElementById('filterLocation');
  const locationDatalist = document.getElementById('locationSuggestions');
  const clearLocationBtn = document.getElementById('btnClearLocationSearch');
  const priceSelect = document.getElementById('filterPrice');
  const categorySelect = document.getElementById('filterCategory');
  const listingTypeSelect = document.getElementById('filterListingType');
  const stateSelect = document.getElementById('filterState');
  const stateLabel = document.getElementById('filterStateLabel');
  const citySelect = document.getElementById('filterCity');
  const cityLabel = document.getElementById('filterCityLabel');
  const pinInput = document.getElementById('filterPinCode');
  const pinLabel = document.getElementById('filterPinCodeLabel');
  const clearPinBtn = document.getElementById('btnClearPinSearch');
  const subbarMatchCount = document.getElementById('portfolioLocationMatchCount');
  const resetBtn = document.getElementById('btnResetFilters');
  const gridContainer = document.getElementById('propertiesGrid');
  const locHelper = window.PrimeLocationHelper || null;

  if (!gridContainer) return;

  // Store original country pill base text once for dynamic counts
  document.querySelectorAll('#portfolioCountryStrip .country-pill-btn').forEach(btn => {
    if (!btn.dataset.baseLabel) {
      btn.dataset.baseLabel = btn.textContent.replace(/\s*\(\d+\)\s*$/, '').trim();
    }
    if (btn.getAttribute('data-country') === activeCountryKey) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  function updatePortfolioCountryCounts() {
    document.querySelectorAll('#portfolioCountryStrip .country-pill-btn').forEach(btn => {
      const code = btn.getAttribute('data-country');
      const base = btn.dataset.baseLabel || btn.textContent.trim();
      const cnt = (code === 'all')
        ? AURELIA_PROPERTIES.length
        : AURELIA_PROPERTIES.filter(p => p.country === code).length;
      btn.textContent = `${base} (${cnt})`;
    });
  }

  function getCountryScopedProperties() {
    return activeCountryKey === 'all'
      ? AURELIA_PROPERTIES
      : AURELIA_PROPERTIES.filter(p => p.country === activeCountryKey);
  }

  function _canonicalCityKey(rawCity) {
    const lc = String(rawCity || '').trim().toLowerCase();
    if (!lc) return '';
    if (lc === 'bangalore' || lc === 'bengaluru' || lc === 'bengalore') return 'bengaluru';
    if (lc === 'mangalore' || lc === 'mangaluru') return 'mangaluru';
    if (lc === 'mysore' || lc === 'mysuru') return 'mysuru';
    if (lc === 'gurgaon' || lc === 'gurugram') return 'gurugram';
    return lc;
  }

  function _displayCityName(rawCity) {
    const trimmed = String(rawCity || '').trim();
    const key = _canonicalCityKey(trimmed);
    if (key === 'bengaluru') return trimmed.toLowerCase() === 'bangalore' ? 'Bangalore / Bengaluru' : (trimmed.charAt(0).toUpperCase() + trimmed.slice(1));
    if (key === 'mangaluru') return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
    if (key === 'mysuru') return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
    if (key === 'gurugram') return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
    return trimmed;
  }

  function _cityMatch(a, b) {
    const ka = _canonicalCityKey(a);
    const kb = _canonicalCityKey(b);
    return Boolean(ka && kb && ka === kb);
  }

  function populateCityDropdown() {
    if (!citySelect) return;
    const cc = locHelper ? locHelper.getCountryConfig(activeCountryKey) : null;
    const allCitiesLabel = cc ? (cc.allCitiesLabel || 'All Cities') : 'All Cities';
    const selectedState = stateSelect ? stateSelect.value : 'all';
    const prevCity = citySelect.value;

    const scoped = getCountryScopedProperties().filter(item => {
      if (selectedState !== 'all') {
        const itemState = (item.state || '').trim();
        if (!itemState || itemState.toLowerCase() !== selectedState.toLowerCase()) return false;
      }
      return true;
    });

    const cityMap = new Map();
    scoped.forEach(item => {
      const c = String(item.city || '').trim();
      if (!c) return;
      const key = _canonicalCityKey(c);
      if (!cityMap.has(key)) {
        cityMap.set(key, _displayCityName(c));
      } else if (c.toLowerCase() === 'bengaluru' || c.toLowerCase() === 'bangalore') {
        cityMap.set(key, 'Bengaluru');
      }
    });

    const sortedCities = Array.from(cityMap.values()).sort((a, b) => a.localeCompare(b));
    citySelect.innerHTML = `<option value="all">${allCitiesLabel}</option>` +
      sortedCities.map(c => `<option value="${c}">${c}</option>`).join('');

    if (prevCity && sortedCities.some(c => _cityMatch(c, prevCity))) {
      const matched = sortedCities.find(c => _cityMatch(c, prevCity));
      citySelect.value = matched;
    } else {
      citySelect.value = 'all';
    }
  }

  function populateLocationSubbar() {
    if (!stateSelect) return;
    const cc = locHelper ? locHelper.getCountryConfig(activeCountryKey) : null;
    const allStatesLabel = cc ? (cc.allStatesLabel || 'All States') : 'All States / Regions';
    const prevState = stateSelect.value;

    if (stateLabel) {
      stateLabel.innerHTML = `<i class="fas fa-map"></i> ${cc ? cc.adminLabel : 'State / Region'}`;
    }
    if (cityLabel) {
      cityLabel.innerHTML = `<i class="fas fa-city"></i> ${activeCountryKey === 'sg' ? 'District / Area' : 'City'}`;
    }
    if (pinLabel) {
      pinLabel.innerHTML = `<i class="fas fa-map-pin"></i> ${cc ? cc.postalLabel : 'PIN / Postal Code'}`;
    }
    if (pinInput) {
      pinInput.placeholder = cc ? (cc.postalSearchPlaceholder || 'Search postal code...') : 'Search PIN / Postal code...';
    }

    const stateCounts = new Map();
    const stateCanonical = new Map();
    const scoped = getCountryScopedProperties();
    scoped.forEach(item => {
      const st = String(item.state || '').trim();
      if (!st) return;
      const key = st.toLowerCase();
      stateCounts.set(key, (stateCounts.get(key) || 0) + 1);
      if (!stateCanonical.has(key)) stateCanonical.set(key, st);
    });

    const orderedStates = [];
    const seen = new Set();
    if (cc && Array.isArray(cc.states)) {
      cc.states.forEach(st => {
        const key = st.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          orderedStates.push(st);
        }
      });
    }
    Array.from(stateCanonical.values()).sort((a, b) => a.localeCompare(b)).forEach(st => {
      const key = st.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        orderedStates.push(st);
      }
    });

    stateSelect.innerHTML = `<option value="all">${allStatesLabel}</option>` +
      orderedStates.map(st => {
        const cnt = stateCounts.get(st.toLowerCase()) || 0;
        const label = cnt > 0 ? `${st} (${cnt})` : st;
        return `<option value="${st}">${label}</option>`;
      }).join('');

    if (prevState && prevState !== 'all') {
      const match = orderedStates.find(s => s.toLowerCase() === prevState.toLowerCase());
      stateSelect.value = match || 'all';
    }
    populateCityDropdown();
  }

  // Set country badge in command bar
  if (activeTag) {
    activeTag.innerHTML = `<span>${countryMeta.flag}</span> ${countryMeta.name}`;
  }

  updatePortfolioCountryCounts();
  populateLocationSubbar();

  // Collect unique locations and owners
  const uniqueLocations = new Set(countryMeta.locations || []);
  const relevantProps = activeCountryKey === 'all' 
    ? AURELIA_PROPERTIES 
    : AURELIA_PROPERTIES.filter(p => p.country === activeCountryKey);

  relevantProps.forEach(p => {
    if (p.city) uniqueLocations.add(p.city);
    if (p.location && p.location !== p.city) uniqueLocations.add(p.location);
    if (p.owner_name) uniqueLocations.add(p.owner_name);
  });

  // Populate dynamic suggestions for location search
  if (locationDatalist) {
    locationDatalist.innerHTML = '';
    uniqueLocations.forEach(loc => {
      const opt = document.createElement('option');
      opt.value = loc;
      locationDatalist.appendChild(opt);
    });
  }

  // Fallback if element is select dropdown
  if (locationInput && locationInput.tagName === 'SELECT') {
    locationInput.innerHTML = '<option value="all">All Locations</option>';
    uniqueLocations.forEach(loc => {
      const opt = document.createElement('option');
      opt.value = loc;
      opt.textContent = loc;
      locationInput.appendChild(opt);
    });
  }

  // URL location pre-fill if specified in query string
  const queryLoc = urlParams.get('location') || urlParams.get('search') || urlParams.get('q');
  if (queryLoc && locationInput) {
    locationInput.value = queryLoc;
    if (clearLocationBtn) clearLocationBtn.style.display = 'flex';
  }

  // URL listing type pre-fill (rent / sale / all)
  const queryListing = (urlParams.get('listing_type') || urlParams.get('purpose') || '').trim().toLowerCase();
  if (queryListing && listingTypeSelect && ['all', 'sale', 'rent'].includes(queryListing)) {
    listingTypeSelect.value = queryListing;
  }

  const queryState = (urlParams.get('state') || '').trim();
  if (queryState && stateSelect) {
    const m = Array.from(stateSelect.options).find(o => o.value.toLowerCase() === queryState.toLowerCase());
    if (m) {
      stateSelect.value = m.value;
      populateCityDropdown();
    }
  }
  const queryCity = (urlParams.get('city') || '').trim();
  if (queryCity && citySelect) {
    const m = Array.from(citySelect.options).find(o => o.value.toLowerCase() === queryCity.toLowerCase());
    if (m) citySelect.value = m.value;
  }
  const queryPin = (urlParams.get('pin') || urlParams.get('zip_code') || '').trim();
  if (queryPin && pinInput) {
    pinInput.value = queryPin;
    if (clearPinBtn) clearPinBtn.style.display = 'flex';
  }

  // Update dynamic price tier labels for local currency
  if (priceSelect && countryMeta.priceLabels) {
    priceSelect.innerHTML = `
      <option value="all">All Price Ranges</option>
      <option value="tier1">${countryMeta.priceLabels.tier1}</option>
      <option value="tier2">${countryMeta.priceLabels.tier2}</option>
      <option value="tier3">${countryMeta.priceLabels.tier3}</option>
    `;
  }

  // Filter and Render function
  function applyFiltersAndRender() {
    const rawQuery = locationInput ? locationInput.value.trim() : '';
    const searchVal = rawQuery.toLowerCase();
    const stateVal = stateSelect ? stateSelect.value : 'all';
    const cityVal = citySelect ? citySelect.value : 'all';
    const rawPin = pinInput ? pinInput.value.trim() : '';
    const pinVal = rawPin.toLowerCase();
    const priceVal = priceSelect ? priceSelect.value : 'all';
    const catVal = categorySelect ? categorySelect.value : 'all';
    const listingVal = listingTypeSelect ? listingTypeSelect.value : 'all';

    // Show/hide clear search buttons
    if (clearLocationBtn && locationInput) {
      clearLocationBtn.style.display = rawQuery ? 'flex' : 'none';
    }
    if (clearPinBtn && pinInput) {
      clearPinBtn.style.display = rawPin ? 'flex' : 'none';
    }

    // Filter properties
    const filtered = AURELIA_PROPERTIES.filter(item => {
      // Must match country (unless 'all')
      if (activeCountryKey !== 'all' && item.country !== activeCountryKey) return false;

      // Filter by State / Union Territory
      if (stateVal && stateVal !== 'all') {
        const itemState = (item.state || '').trim().toLowerCase();
        if (itemState !== stateVal.toLowerCase()) return false;
      }

      // Filter by City
      if (cityVal && cityVal !== 'all') {
        if (!_cityMatch(item.city, cityVal)) return false;
      }

      // Filter by PIN / Postal Code
      if (pinVal) {
        const itemZip = String(item.zip_code || '').trim().toLowerCase();
        if (!itemZip.includes(pinVal)) return false;
      }

      // Filter by location & owner search query
      if (searchVal && searchVal !== 'all') {
        const city = (item.city || '').toLowerCase();
        const st = (item.state || '').toLowerCase();
        const loc = (item.location || '').toLowerCase();
        const locality = (item.locality || '').toLowerCase();
        const zip = String(item.zip_code || '').toLowerCase();
        const title = (item.title || '').toLowerCase();
        const desc = (item.description || '').toLowerCase();
        const owner = (item.owner_name || '').toLowerCase();
        const matches = city.includes(searchVal) ||
                        st.includes(searchVal) ||
                        loc.includes(searchVal) ||
                        locality.includes(searchVal) ||
                        zip.includes(searchVal) ||
                        title.includes(searchVal) ||
                        desc.includes(searchVal) ||
                        owner.includes(searchVal);
        if (!matches) {
          return false;
        }
      }

      // Filter by price tier
      if (priceVal !== 'all' && item.priceTier !== priceVal) {
        return false;
      }

      // Filter by category
      if (catVal !== 'all' && item.category !== catVal) {
        return false;
      }

      // Filter by listing type (Rent / Sale / Both)
      if (listingVal !== 'all') {
        const itemListing = getPropertyListingType(item);
        if (itemListing !== 'both' && itemListing !== listingVal) {
          return false;
        }
      }

      return true;
    });

    // Update result counter
    const totalInScope = activeCountryKey === 'all'
      ? AURELIA_PROPERTIES.length
      : AURELIA_PROPERTIES.filter(p => p.country === activeCountryKey).length;
    if (resultCounter) {
      resultCounter.innerHTML = `Showing <span>${filtered.length}</span> of <span>${totalInScope}</span> registered properties`;
    }
    if (subbarMatchCount) {
      subbarMatchCount.textContent = `${filtered.length} matching ${filtered.length === 1 ? 'property' : 'properties'}`;
    }

    // Render cards
    renderPropertyGrid(filtered, gridContainer);
  }

  // Attach filter event listeners
  if (locationInput) {
    locationInput.addEventListener('input', applyFiltersAndRender);
    locationInput.addEventListener('change', applyFiltersAndRender);
  }
  if (clearLocationBtn && locationInput) {
    clearLocationBtn.addEventListener('click', () => {
      locationInput.value = '';
      clearLocationBtn.style.display = 'none';
      locationInput.focus();
      applyFiltersAndRender();
    });
  }
  if (stateSelect) {
    stateSelect.addEventListener('change', () => {
      if (citySelect) citySelect.value = 'all';
      populateCityDropdown();
      applyFiltersAndRender();
    });
  }
  if (citySelect) {
    citySelect.addEventListener('change', applyFiltersAndRender);
  }
  if (pinInput) {
    pinInput.addEventListener('input', applyFiltersAndRender);
    pinInput.addEventListener('change', applyFiltersAndRender);
  }
  if (clearPinBtn && pinInput) {
    clearPinBtn.addEventListener('click', () => {
      pinInput.value = '';
      clearPinBtn.style.display = 'none';
      pinInput.focus();
      applyFiltersAndRender();
    });
  }
  if (priceSelect) priceSelect.addEventListener('change', applyFiltersAndRender);
  if (categorySelect) categorySelect.addEventListener('change', applyFiltersAndRender);
  if (listingTypeSelect) listingTypeSelect.addEventListener('change', applyFiltersAndRender);

  // Reset button
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (locationInput) {
        locationInput.value = (locationInput.tagName === 'SELECT') ? 'all' : '';
      }
      if (clearLocationBtn) clearLocationBtn.style.display = 'none';
      if (stateSelect) stateSelect.value = 'all';
      populateCityDropdown();
      if (citySelect) citySelect.value = 'all';
      if (pinInput) pinInput.value = '';
      if (clearPinBtn) clearPinBtn.style.display = 'none';
      if (priceSelect) priceSelect.value = 'all';
      if (categorySelect) categorySelect.value = 'all';
      if (listingTypeSelect) listingTypeSelect.value = 'all';
      applyFiltersAndRender();
    });
  }

  // Initial render with current array
  applyFiltersAndRender();

  // Dynamically load latest live properties from backend API
  const apiStatusEl = document.getElementById('portfolioApiStatus');
  function setPortfolioApiStatus(type, message) {
    if (!apiStatusEl) return;
    if (!type) {
      apiStatusEl.style.display = 'none';
      apiStatusEl.innerHTML = '';
      return;
    }
    apiStatusEl.style.display = 'flex';
    if (type === 'loading') {
      apiStatusEl.className = 'portfolio-api-status is-loading';
      apiStatusEl.innerHTML = `<i class="fas fa-circle-notch fa-spin"></i> <span>${message}</span>`;
    } else if (type === 'error') {
      apiStatusEl.className = 'portfolio-api-status is-error';
      apiStatusEl.innerHTML = `<i class="fas fa-triangle-exclamation"></i> <span>${message}</span> <button type="button" class="portfolio-retry-btn" id="btnRetryPortfolioApi"><i class="fas fa-rotate-right"></i> Retry</button>`;
      const retryBtn = document.getElementById('btnRetryPortfolioApi');
      if (retryBtn) {
        retryBtn.addEventListener('click', loadLivePropertiesFromDatabase);
      }
    }
  }

  async function loadLivePropertiesFromDatabase() {
    setPortfolioApiStatus('loading', 'Loading live registered properties...');
    try {
      const resp = await fetch('/api/properties?limit=250', { cache: 'no-store' });
      if (!resp.ok) {
        setPortfolioApiStatus('error', `Unable to load live properties (server returned ${resp.status}).`);
        return;
      }
      const dbProps = await resp.json();
      setPortfolioApiStatus(null, '');
      if (!Array.isArray(dbProps) || dbProps.length === 0) return;

      // Map all database properties
      const mappedDbProps = dbProps.map(mapDbPropertyToAurelia);

      // Create lookup map by normalized title (keeping extra duplicates in extraDbProps)
      const dbTitleMap = new Map();
      const extraDbProps = [];
      mappedDbProps.forEach(function(p) {
        const key = (p.title || '').trim().toLowerCase();
        if (key && !dbTitleMap.has(key)) {
          dbTitleMap.set(key, p);
        } else {
          extraDbProps.push(p);
        }
      });

      // Update existing static items that match DB properties without overwriting non-empty static location with null/placeholder
      const twoLetterCodes = new Set(['IN', 'AE', 'US', 'UK', 'GB', 'CA', 'AU', 'SG', 'FR', 'DE', 'CH', 'JP']);
      AURELIA_PROPERTIES = AURELIA_PROPERTIES.map(function(existing) {
        const titleKey = (existing.title || '').trim().toLowerCase();
        if (dbTitleMap.has(titleKey)) {
          const dbItem = dbTitleMap.get(titleKey);
          dbTitleMap.delete(titleKey); // mark as consumed
          const mergedCountry = dbItem.country || existing.country || null;
          const dbStateClean = (dbItem.state || '').trim();
          const mergedState = (dbStateClean && !twoLetterCodes.has(dbStateClean.toUpperCase()))
            ? dbStateClean
            : (existing.state || dbStateClean || '');
          const mergedCity = (dbItem.city && existing.city && dbItem.city.toLowerCase().includes(existing.city.toLowerCase()))
            ? existing.city
            : (existing.city || dbItem.city || '');
          const mergedLocality = dbItem.locality || existing.locality || '';
          const mergedZip = (dbItem.zip_code && dbItem.zip_code !== '400001' && dbItem.zip_code !== '00000')
            ? dbItem.zip_code
            : (existing.zip_code || dbItem.zip_code || '');
          const mergedLocation = existing.location || dbItem.location || '';
          return Object.assign({}, existing, dbItem, {
            id: existing.id,
            rawDbId: dbItem.rawDbId,
            country: mergedCountry,
            state: mergedState,
            city: mergedCity,
            locality: mergedLocality,
            zip_code: mergedZip,
            location: mergedLocation,
          });
        }
        return Object.assign({}, existing, { owner_name: existing.owner_name || 'Admin Prime' });
      });

      // Collect all remaining DB properties that were not in static AURELIA_PROPERTIES
      const remainingDbProps = [];
      dbTitleMap.forEach(function(dbItem) {
        remainingDbProps.push(dbItem);
      });
      remainingDbProps.push(...extraDbProps);

      if (remainingDbProps.length > 0) {
        // Prepend user registered properties so newest appear first
        AURELIA_PROPERTIES.unshift(...remainingDbProps);
      }

      // Update dynamic country counts, state/city subbar, and location suggestions
      updatePortfolioCountryCounts();
      populateLocationSubbar();
      if (queryState && stateSelect) {
        const m = Array.from(stateSelect.options).find(o => o.value.toLowerCase() === queryState.toLowerCase());
        if (m) {
          stateSelect.value = m.value;
          populateCityDropdown();
        }
      }
      if (queryCity && citySelect) {
        const m = Array.from(citySelect.options).find(o => o.value.toLowerCase() === queryCity.toLowerCase());
        if (m) citySelect.value = m.value;
      }

      AURELIA_PROPERTIES.forEach(function(p) {
        if (activeCountryKey === 'all' || p.country === activeCountryKey) {
          if (p.city) uniqueLocations.add(p.city);
          if (p.state) uniqueLocations.add(p.state);
          if (p.locality) uniqueLocations.add(p.locality);
          if (p.location && p.location !== p.city) uniqueLocations.add(p.location);
          if (p.owner_name) uniqueLocations.add(p.owner_name);
        }
      });

      if (locationDatalist) {
        locationDatalist.innerHTML = '';
        uniqueLocations.forEach(function(loc) {
          const opt = document.createElement('option');
          opt.value = loc;
          locationDatalist.appendChild(opt);
        });
      }

      // Re-render grid with the live registered properties
      applyFiltersAndRender();
    } catch (err) {
      console.warn('Could not load live properties from database API:', err);
      setPortfolioApiStatus('error', 'Unable to connect to the property server. Please check your connection and retry.');
    }
  }

  loadLivePropertiesFromDatabase();
  initMobileMenu();
}

// 5. Render Bento Grid Cards
function renderPropertyGrid(properties, container) {
  const favs = getFavorites();

  if (properties.length === 0) {
    container.innerHTML = `
      <div class="no-properties-found">
        <i class="fas fa-building-circle-exclamation"></i>
        <h3>No Properties Match Your Filter Criteria</h3>
        <p>Adjust your location, price, category, or country filters to discover luxury estates.</p>
        <button class="btn-pill-dark" onclick="document.getElementById('btnResetFilters').click()">
          <i class="fas fa-rotate-left"></i> Reset All Filters
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = properties.map(p => {
    const isFav = favs.includes(p.id);
    const ownerName = p.owner_name || (p.owner ? (p.owner.name || p.owner.first_name) : '') || 'Admin Prime';
    const rawInr = window.parseINRPrice ? window.parseINRPrice(p.price || p.priceDisplay) : 0;
    const isRent = getPropertyListingType(p) === 'rent' || String(p.priceDisplay || '').toLowerCase().includes('/mo') || String(p.priceDisplay || '').toLowerCase().includes('/ mo');
    const displayPrice = (rawInr > 0 && window.formatCurrencyAmount)
      ? window.formatCurrencyAmount(rawInr) + (isRent ? ' / mo' : '')
      : p.priceDisplay;
    const specsMod = window.PrimePropertySpecs || window.PrimeOfficeHelper;
    const isOffice = Boolean(p.isOffice) || (specsMod && specsMod.isOfficeProperty(p));
    const detailsPanelHtml = specsMod ? specsMod.buildDetailsSection(p, { collapsedByDefault: true }) : '';
    const hasDetailsPanel = Boolean(detailsPanelHtml);
    const specsRowHtml = isOffice
      ? `
          <div class="property-specs">
            <div class="spec-item">
              <i class="fas fa-briefcase"></i>
              <span>Private Office</span>
            </div>
            ${p.sqft ? `
            <div class="spec-item">
              <i class="fas fa-ruler-combined"></i>
              <span>${p.sqft}</span>
            </div>` : ''}
            <div class="spec-item spec-item-view-details">
              <i class="fas fa-eye"></i>
              <span>View Details</span>
            </div>
          </div>
        `
      : `
          <div class="property-specs">
            ${p.beds ? `
            <div class="spec-item">
              <i class="fas fa-bed"></i>
              <span>${p.beds}</span>
            </div>` : ''}
            ${p.sqft ? `
            <div class="spec-item">
              <i class="fas fa-ruler-combined"></i>
              <span>${p.sqft}</span>
            </div>` : ''}
            <div class="spec-item spec-item-view-details">
              <i class="fas fa-eye"></i>
              <span>View Details</span>
            </div>
          </div>
        `;
    return `
      <div class="property-card${isOffice ? ' is-office-card' : ''}${hasDetailsPanel ? ' has-details-panel' : ''}" onclick="openPropertyInquiryModal('${p.id}')">
        <img src="${p.image || NO_IMAGE_PLACEHOLDER_SVG}" alt="${p.title}" class="property-card-bg" loading="lazy" onerror="this.onerror=null;this.src=NO_IMAGE_PLACEHOLDER_SVG;">
        
        <!-- Top Floating Pills -->
        <div class="property-top-pills">
          <div style="display: flex; gap: 0.5rem; align-items: center; flex-wrap: wrap;">
            <div class="property-price-pill" data-price-inr="${rawInr}" data-price-suffix="${isRent ? ' / mo' : ''}">${displayPrice}</div>
            <!-- Foreign Buyer Badge -->
            <span class="badge-foreign-eligible" style="background: rgba(36, 48, 35, 0.88); backdrop-filter: blur(8px); border: 1px solid rgba(52, 211, 153, 0.55); color: #34D399; font-size: 0.7rem; font-weight: 700; padding: 0.35rem 0.75rem; border-radius: 9999px; display: inline-flex; align-items: center; gap: 0.35rem;">
              <i class="fas fa-passport" style="font-size: 0.75rem;"></i> Foreign / NRI Eligible
            </span>
          </div>
          <div style="display: flex; gap: 0.5rem; align-items: center;">
            <span class="property-category-tag">${p.category}</span>
            <button class="btn-favorite-toggle ${isFav ? 'active' : ''}" 
                    data-fav-id="${p.id}" 
                    onclick="toggleFavorite('${p.id}', event)" 
                    aria-label="Save property"
                    title="${isFav ? 'Saved in collection' : 'Save Property'}">
              <i class="fas fa-bookmark" style="${isFav ? 'color: #C28B52;' : ''}"></i>
            </button>
          </div>
        </div>

        <!-- Bottom Gradient Overlay -->
        <div class="property-overlay">
          <!-- Property Owner Tag -->
          <div class="property-owner-tag">
            <i class="fas fa-user-tie"></i>
            <span>Property Owner: <strong>${ownerName}</strong></span>
          </div>

          <h3 class="property-title" title="${String(p.title || '').replace(/"/g, '&quot;')}">${p.title}</h3>
          <div class="property-location" title="${String(p.location || '').replace(/"/g, '&quot;')}">
            <i class="fas fa-location-dot"></i>
            <span>${p.location}</span>
          </div>
          ${detailsPanelHtml}
          ${specsRowHtml}
        </div>
      </div>
    `;
  }).join('');
}

// 6. Interactive Property Inquiry Modal & Gallery / Lightbox Controller
const inquiryGalleryState = {
  title: '',
  images: [],
  activeIndex: 0,
  openSeq: 0,
  bound: false
};

function ensureLightboxElement() {
  let lb = document.getElementById('propertyImageLightbox');
  if (lb) return lb;
  lb = document.createElement('div');
  lb.id = 'propertyImageLightbox';
  lb.className = 'property-lightbox-overlay';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Full Property Image Viewer');
  lb.innerHTML = `
    <div class="property-lightbox-topbar">
      <div class="property-lightbox-meta">
        <span class="property-lightbox-counter" id="lightboxCounter">1 / 1</span>
        <span class="property-lightbox-title" id="lightboxPropTitle">Property Image</span>
      </div>
      <button type="button" class="property-lightbox-close" id="lightboxCloseBtn" aria-label="Close full image view">
        <i class="fas fa-times"></i>
      </button>
    </div>
    <div class="property-lightbox-stage">
      <button type="button" class="property-lightbox-arrow property-lightbox-prev" id="lightboxPrevBtn" aria-label="Previous image">
        <i class="fas fa-chevron-left"></i>
      </button>
      <img src="" alt="Full Property View" class="property-lightbox-img" id="lightboxMainImg">
      <button type="button" class="property-lightbox-arrow property-lightbox-next" id="lightboxNextBtn" aria-label="Next image">
        <i class="fas fa-chevron-right"></i>
      </button>
    </div>
    <div class="property-lightbox-thumbs" id="lightboxThumbs"></div>
  `;
  document.body.appendChild(lb);

  const closeBtn = document.getElementById('lightboxCloseBtn');
  const prevBtn = document.getElementById('lightboxPrevBtn');
  const nextBtn = document.getElementById('lightboxNextBtn');
  if (closeBtn) closeBtn.addEventListener('click', closePropertyLightbox);
  if (prevBtn) prevBtn.addEventListener('click', function(e) { e.stopPropagation(); stepInquiryImage(-1); });
  if (nextBtn) nextBtn.addEventListener('click', function(e) { e.stopPropagation(); stepInquiryImage(1); });
  lb.addEventListener('click', function(e) {
    if (e.target === lb || e.target.classList.contains('property-lightbox-stage')) {
      closePropertyLightbox();
    }
  });
  return lb;
}

function renderInquiryGalleryAndLightbox() {
  const images = inquiryGalleryState.images;
  const total = images.length;
  if (total > 0 && inquiryGalleryState.activeIndex >= total) {
    inquiryGalleryState.activeIndex = 0;
  }
  const idx = Math.max(0, inquiryGalleryState.activeIndex);

  const mainImg = document.getElementById('modalGalleryMainImg');
  const placeholder = document.getElementById('modalGalleryPlaceholder');
  const counter = document.getElementById('modalGalleryCounter');
  const prevBtn = document.getElementById('modalGalleryPrevBtn');
  const nextBtn = document.getElementById('modalGalleryNextBtn');
  const fullBtn = document.getElementById('modalViewFullImgBtn');
  const thumbsWrap = document.getElementById('modalGalleryThumbs');

  if (total === 0) {
    if (mainImg) {
      mainImg.onerror = null;
      mainImg.style.display = 'none';
      mainImg.removeAttribute('src');
    }
    if (placeholder) placeholder.style.display = 'flex';
    if (counter) counter.style.display = 'none';
    if (prevBtn) prevBtn.style.display = 'none';
    if (nextBtn) nextBtn.style.display = 'none';
    if (fullBtn) fullBtn.style.display = 'none';
    if (thumbsWrap) {
      thumbsWrap.style.display = 'none';
      thumbsWrap.innerHTML = '';
    }
    closePropertyLightbox();
    return;
  }

  const activeUrl = images[idx];
  if (placeholder) placeholder.style.display = 'none';
  if (mainImg) {
    mainImg.style.display = 'block';
    mainImg.alt = `${inquiryGalleryState.title || 'Property'} image ${idx + 1}`;
    mainImg.onerror = function() {
      inquiryGalleryState.images = inquiryGalleryState.images.filter((_, i) => i !== idx);
      inquiryGalleryState.activeIndex = 0;
      renderInquiryGalleryAndLightbox();
    };
    mainImg.src = activeUrl;
  }
  if (counter) {
    counter.textContent = `${idx + 1} / ${total}`;
    counter.style.display = 'inline-block';
  }
  if (prevBtn) prevBtn.style.display = total > 1 ? 'inline-flex' : 'none';
  if (nextBtn) nextBtn.style.display = total > 1 ? 'inline-flex' : 'none';
  if (fullBtn) fullBtn.style.display = 'inline-flex';

  if (thumbsWrap) {
    if (total > 1) {
      thumbsWrap.innerHTML = '';
      images.forEach((url, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'modal-gallery-thumb' + (i === idx ? ' is-active' : '');
        btn.setAttribute('aria-label', `View image ${i + 1} of ${total}`);
        const tImg = document.createElement('img');
        tImg.src = url;
        tImg.alt = `${inquiryGalleryState.title || 'Property'} thumbnail ${i + 1}`;
        tImg.onerror = function() {
          btn.style.display = 'none';
        };
        btn.appendChild(tImg);
        btn.addEventListener('click', function() {
          setInquiryActiveImage(i);
        });
        thumbsWrap.appendChild(btn);
      });
      thumbsWrap.style.display = 'flex';
    } else {
      thumbsWrap.style.display = 'none';
      thumbsWrap.innerHTML = '';
    }
  }

  // Sync open lightbox if active
  const lb = document.getElementById('propertyImageLightbox');
  if (lb && lb.classList.contains('open')) {
    const lbTitle = document.getElementById('lightboxPropTitle');
    const lbCounter = document.getElementById('lightboxCounter');
    const lbImg = document.getElementById('lightboxMainImg');
    const lbPrev = document.getElementById('lightboxPrevBtn');
    const lbNext = document.getElementById('lightboxNextBtn');
    const lbThumbs = document.getElementById('lightboxThumbs');

    if (lbTitle) lbTitle.textContent = inquiryGalleryState.title || 'Property Gallery';
    if (lbCounter) lbCounter.textContent = `${idx + 1} / ${total}`;
    if (lbImg) {
      lbImg.src = activeUrl;
      lbImg.alt = `${inquiryGalleryState.title || 'Property'} full image ${idx + 1}`;
    }
    if (lbPrev) lbPrev.style.display = total > 1 ? 'inline-flex' : 'none';
    if (lbNext) lbNext.style.display = total > 1 ? 'inline-flex' : 'none';
    if (lbThumbs) {
      if (total > 1) {
        lbThumbs.innerHTML = '';
        images.forEach((url, i) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'property-lightbox-thumb' + (i === idx ? ' is-active' : '');
          btn.setAttribute('aria-label', `Full view image ${i + 1}`);
          const tImg = document.createElement('img');
          tImg.src = url;
          tImg.alt = '';
          btn.appendChild(tImg);
          btn.addEventListener('click', function(e) {
            e.stopPropagation();
            setInquiryActiveImage(i);
          });
          lbThumbs.appendChild(btn);
        });
        lbThumbs.style.display = 'flex';
      } else {
        lbThumbs.style.display = 'none';
        lbThumbs.innerHTML = '';
      }
    }
  }
}

function setInquiryActiveImage(index) {
  const total = inquiryGalleryState.images.length;
  if (total === 0) return;
  inquiryGalleryState.activeIndex = ((index % total) + total) % total;
  renderInquiryGalleryAndLightbox();
}

function stepInquiryImage(delta) {
  if (inquiryGalleryState.images.length <= 1) return;
  setInquiryActiveImage(inquiryGalleryState.activeIndex + delta);
}

function openPropertyLightbox() {
  if (inquiryGalleryState.images.length === 0) return;
  const lb = ensureLightboxElement();
  lb.classList.add('open');
  renderInquiryGalleryAndLightbox();
}

function closePropertyLightbox() {
  const lb = document.getElementById('propertyImageLightbox');
  if (lb) lb.classList.remove('open');
}

function bindInquiryGalleryEventsOnce() {
  if (inquiryGalleryState.bound) return;
  inquiryGalleryState.bound = true;

  const mainImg = document.getElementById('modalGalleryMainImg');
  const fullBtn = document.getElementById('modalViewFullImgBtn');
  const prevBtn = document.getElementById('modalGalleryPrevBtn');
  const nextBtn = document.getElementById('modalGalleryNextBtn');
  const modal = document.getElementById('inquiryModal');

  if (mainImg) mainImg.addEventListener('click', openPropertyLightbox);
  if (fullBtn) fullBtn.addEventListener('click', openPropertyLightbox);
  if (prevBtn) prevBtn.addEventListener('click', function(e) { e.stopPropagation(); stepInquiryImage(-1); });
  if (nextBtn) nextBtn.addEventListener('click', function(e) { e.stopPropagation(); stepInquiryImage(1); });

  if (modal) {
    modal.addEventListener('click', function(e) {
      if (e.target === modal) closePropertyInquiryModal();
    });
  }

  document.addEventListener('keydown', function(e) {
    const lb = document.getElementById('propertyImageLightbox');
    const lbOpen = lb && lb.classList.contains('open');
    if (lbOpen) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closePropertyLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepInquiryImage(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepInquiryImage(1);
      }
      return;
    }
    if (e.key === 'Escape') {
      const inq = document.getElementById('inquiryModal');
      if (inq && inq.classList.contains('open')) {
        closePropertyInquiryModal();
      }
    }
  });
}

function openPropertyInquiryModal(propId) {
  const prop = AURELIA_PROPERTIES.find(p => p.id === propId || String(p.rawDbId) === String(propId) || String(p.id) === ('db-' + propId));
  if (!prop) return;

  bindInquiryGalleryEventsOnce();

  const modal = document.getElementById('inquiryModal');
  const title = document.getElementById('modalPropTitle');
  const loc = document.getElementById('modalPropLocation');
  const price = document.getElementById('modalPropPrice');
  const ownerEl = document.getElementById('modalPropOwner');
  const hiddenInput = document.getElementById('modalPropIdInput');

  if (modal && title && loc) {
    title.textContent = prop.title;
    loc.textContent = prop.location;
    if (price) price.textContent = prop.priceDisplay;
    const ownerName = prop.owner_name || 'Admin Prime';
    if (ownerEl) {
      ownerEl.innerHTML = `<strong>${ownerName}</strong>` + (prop.owner_email ? ` <span style="font-size: 0.78rem; opacity: 0.85;">(${prop.owner_email})</span>` : '');
    }
    if (hiddenInput) hiddenInput.value = `${prop.title} (Owner: ${ownerName})`;

    const initialImages = extractPropertyImages(prop);
    inquiryGalleryState.openSeq += 1;
    const mySeq = inquiryGalleryState.openSeq;
    inquiryGalleryState.title = prop.title || 'Property';
    inquiryGalleryState.images = initialImages;
    inquiryGalleryState.activeIndex = 0;
    closePropertyLightbox();
    renderInquiryGalleryAndLightbox();

    if (modal._closeTimer) {
      clearTimeout(modal._closeTimer);
      modal._closeTimer = null;
    }
    modal.classList.remove('closing');
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';

    const modalBody = modal.querySelector('.modal-body');
    if (modalBody) modalBody.scrollTop = 0;

    // Fetch latest property details from backend so previously registered or updated properties always show exact DB images
    if (prop.rawDbId) {
      fetch(`/api/properties/${prop.rawDbId}`, { cache: 'no-store' })
        .then(res => (res.ok ? res.json() : null))
        .then(fresh => {
          if (!fresh || inquiryGalleryState.openSeq !== mySeq) return;
          const freshImages = extractPropertyImages({
            images: fresh.images,
            image_urls: fresh.image_urls,
            isDbProperty: true
          });
          prop.images = freshImages;
          prop.hasRealImages = freshImages.length > 0;
          prop.image = freshImages[0] || NO_IMAGE_PLACEHOLDER_SVG;

          if (JSON.stringify(freshImages) !== JSON.stringify(inquiryGalleryState.images)) {
            inquiryGalleryState.images = freshImages;
            inquiryGalleryState.activeIndex = 0;
            renderInquiryGalleryAndLightbox();
          }
          if (ownerEl && (fresh.owner_name || fresh.owner_email)) {
            const freshOwner = fresh.owner_name || ownerName;
            ownerEl.innerHTML = `<strong>${freshOwner}</strong>` + (fresh.owner_email ? ` <span style="font-size: 0.78rem; opacity: 0.85;">(${fresh.owner_email})</span>` : '');
          }
        })
        .catch(() => {});
    }
  }
}

function closePropertyInquiryModal() {
  closePropertyLightbox();
  const modal = document.getElementById('inquiryModal');
  if (modal && modal.classList.contains('open') && !modal.classList.contains('closing')) {
    modal.classList.add('closing');
    modal._closeTimer = setTimeout(() => {
      modal.classList.remove('open', 'closing');
      document.body.style.overflow = '';
      modal._closeTimer = null;
    }, 540);
  }
}

// 7. Mobile Navigation Toggle Handler
function initMobileMenu() {
  const toggle = document.getElementById('mobileMenuToggle');
  const menu = document.getElementById('navLinks') || document.getElementById('navMenu');
  if (toggle && menu) {
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      menu.classList.toggle('mobile-open');
      menu.classList.toggle('open');
      const icon = toggle.querySelector('i');
      if (icon) {
        if (menu.classList.contains('mobile-open') || menu.classList.contains('open')) {
          icon.classList.remove('fa-bars');
          icon.classList.add('fa-times');
        } else {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
    });

    const closeBtn = document.getElementById('mobileDrawerClose') || menu.querySelector('.mobile-drawer-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        menu.classList.remove('mobile-open');
        menu.classList.remove('open');
        const icon = toggle.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      });
    }

    document.addEventListener('click', (e) => {
      if (!menu.contains(e.target) && !toggle.contains(e.target)) {
        menu.classList.remove('mobile-open');
        menu.classList.remove('open');
        const icon = toggle.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
    });
  }
}

// 8. Contact & Auth Feedback Handlers
function runAureliaInit() {
  // Check page context
  if (document.getElementById('viewPropertiesCta')) {
    initWelcomePage();
  }
  if (document.getElementById('propertiesGrid')) {
    initPropertiesPage();
  }
}

// Global exports for inline HTML event handlers
window.openSavedDrawer = openSavedDrawer;
window.closeSavedDrawer = closeSavedDrawer;
window.clearAllSavedProperties = clearAllSavedProperties;
window.updateSavedCountBadge = updateSavedCountBadge;
window.renderSavedDrawerItems = renderSavedDrawerItems;
window.toggleFavorite = toggleFavorite;
window.initPropertiesPage = initPropertiesPage;

// Setup Saved Drawer navigation buttons and badges
function initSavedDrawerNavigation() {
  const savedBtns = document.querySelectorAll('#savedPropertiesBtn, .saved-btn');
  savedBtns.forEach(btn => {
    // Avoid double-binding
    if (!btn.dataset.drawerBound) {
      btn.dataset.drawerBound = 'true';
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openSavedDrawer();
      });
    }
  });
  updateSavedCountBadge();
}

// Ensure execution even if DOMContentLoaded already fired
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    runAureliaInit();
    initSavedDrawerNavigation();
  });
} else {
  runAureliaInit();
  initSavedDrawerNavigation();
}

document.addEventListener('DOMContentLoaded', () => {
  initSavedDrawerNavigation();

  // Handle contact form submission
  const contactForm = document.getElementById('luxuryContactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for contacting Aurelia Private Estates. A Senior Private Advisor will review your inquiry within 4 hours under strict discretion.');
      contactForm.reset();
    });
  }

  // Handle modal inquiry form
  const modalForm = document.getElementById('modalInquiryForm');
  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you! Your viewing request has been received. Our team will contact you shortly.');
      modalForm.reset();
      closePropertyInquiryModal();
    });
  }
});


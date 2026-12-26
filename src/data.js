// Mock data. Amounts are in rupees: sale price, monthly rent, or refundable lease deposit.
export const SITE = import.meta.env?.VITE_SITE_NAME || 'zerobroker.tn'

export const AREAS = ['OMR', 'ECR', 'Velachery', 'Adyar', 'Anna Nagar', 'Mylapore', 'Besant Nagar', 'Thiruvanmiyur', 'Tambaram', 'Porur']
export const TYPES = ['Apartment', 'Villa', 'House', 'Plot']
export const DEALS = { Buy: 'For sale', Rent: 'For rent', Lease: 'For lease' }
export const BUDGETS = {
  All: {},
  Buy: { 'Under ₹50 lakh': [0, 50e5], '₹50 lakh–1 crore': [50e5, 1e7], '₹1–2 crore': [1e7, 2e7], 'Over ₹2 crore': [2e7, Infinity] },
  Rent: { 'Under ₹20,000': [0, 20e3], '₹20,000–40,000': [20e3, 40e3], 'Over ₹40,000': [40e3, Infinity] },
  Lease: { 'Under ₹10 lakh': [0, 10e5], '₹10–20 lakh': [10e5, 20e5], 'Over ₹20 lakh': [20e5, Infinity] },
}
export const ANY = { deal: 'All', area: 'All of Chennai', type: 'Any type', beds: 'Any BHK', cond: 'New or used', budget: 'Any budget' }

const near = (...pairs) => pairs.map((p) => p.split(': '))

// `pinned` is the paid slot for an urgent seller. `days` is how long ago the owner posted.
export const LOTS = [
  { deal: 'Buy', cond: 'Used', title: 'Two-storey house, timber front', area: 'Thiruvanmiyur', type: 'House', beds: 3, sqft: 2400, amount: 235e5, days: 0, img: 'thiru-house', land: 1950, facing: 'East', age: 11, parking: '1 covered, 1 open', approval: 'CMDA', near: near('Beach: 1.1 km', 'Railway station: 900 m', 'Nearest school: 600 m') },
  { deal: 'Buy', cond: 'New', title: 'Corner plot in a gated layout', area: 'OMR', type: 'Plot', beds: 0, sqft: 2400, amount: 48e5, days: 0, img: 'omr-plot', land: 2400, facing: 'East', road: '30 ft', approval: 'DTCP', near: near('OMR main road: 1.6 km', 'Bus stop: 700 m', 'Nearest school: 2.1 km') },
  { deal: 'Rent', cond: 'Used', title: 'Furnished flat by the tank', area: 'Mylapore', type: 'Apartment', beds: 2, sqft: 940, amount: 32e3, deposit: 1.5e5, days: 1, img: 'mylapore-flat', floor: '3rd of 3', facing: 'East', age: 14, parking: '1 covered', furnishing: 'Fully furnished', near: near('Temple tank: 300 m', 'Railway station: 850 m', 'Nearest hospital: 1.1 km') },
  { deal: 'Lease', cond: 'New', title: 'First-occupant flat near the lake', area: 'Velachery', type: 'Apartment', beds: 2, sqft: 1010, amount: 18e5, days: 1, img: 'velachery-block', floor: '5th of 7', facing: 'North', parking: '1 covered', furnishing: 'Unfurnished', near: near('Railway station: 1.4 km', 'Shopping mall: 1.9 km', 'Nearest school: 700 m') },
  { deal: 'Buy', cond: 'Used', title: 'High-ceiling flat, owner moving out', area: 'Velachery', type: 'Apartment', beds: 2, sqft: 1040, amount: 46e5, days: 2, pinned: true, img: 'velachery-loft', uds: 410, floor: '4th of 4', facing: 'West', age: 9, parking: '1 covered', approval: 'CMDA', near: near('Railway station: 1.1 km', 'Bus stop: 300 m', 'Nearest school: 800 m') },
  { deal: 'Rent', cond: 'Used', title: 'Open-plan garden flat', area: 'Adyar', type: 'Apartment', beds: 3, sqft: 1650, amount: 68e3, deposit: 4e5, days: 2, img: 'adyar-flat', floor: 'Ground of 4', facing: 'West', age: 9, parking: '2 covered', furnishing: 'Semi-furnished', near: near('Adyar signal: 800 m', 'Nearest school: 650 m', 'Nearest hospital: 1.3 km') },
  { deal: 'Buy', cond: 'Used', title: 'Pool villa off the coast road', area: 'ECR', type: 'Villa', beds: 4, sqft: 4200, amount: 385e5, days: 3, img: 'ecr-villa', land: 5400, facing: 'East', age: 6, parking: '3 covered', approval: 'CMDA', near: near('Beach: 400 m', 'ECR main road: 250 m', 'Nearest school: 1.8 km') },
  { deal: 'Lease', cond: 'New', title: 'Flat with a fitted kitchen', area: 'OMR', type: 'Apartment', beds: 2, sqft: 1080, amount: 14e5, days: 3, img: 'omr-kitchen', floor: '6th of 9', facing: 'North', parking: '1 covered', furnishing: 'Semi-furnished', near: near('OMR main road: 600 m', 'Tech park: 1.2 km', 'Nearest hospital: 2.4 km') },
  { deal: 'Buy', cond: 'New', title: 'New flat with a wide balcony', area: 'Porur', type: 'Apartment', beds: 2, sqft: 1120, amount: 58e5, days: 4, img: 'porur-block', uds: 440, floor: '2nd of 5', facing: 'East', parking: '1 covered', approval: 'CMDA', near: near('Porur junction: 1.3 km', 'Nearest hospital: 1.7 km', 'Nearest school: 900 m') },
  { deal: 'Rent', cond: 'Used', title: 'Sunlit flat on a quiet avenue', area: 'Anna Nagar', type: 'Apartment', beds: 1, sqft: 720, amount: 19e3, deposit: 1e5, days: 4, img: 'annanagar-flat', floor: '2nd of 4', facing: 'South', age: 16, parking: '1 open', furnishing: 'Semi-furnished', near: near('Metro station: 650 m', 'Park: 400 m', 'Nearest hospital: 1.5 km') },
  { deal: 'Buy', cond: 'Used', title: 'Half-ground plot among homes', area: 'Tambaram', type: 'Plot', beds: 0, sqft: 1200, amount: 27e5, days: 5, img: 'tambaram-plots', land: 1200, facing: 'North', road: '24 ft', approval: 'CMDA', near: near('Railway station: 2.2 km', 'Bus stop: 500 m', 'Nearest school: 1 km') },
  { deal: 'Rent', cond: 'New', title: 'White villa with a pool', area: 'ECR', type: 'Villa', beds: 4, sqft: 3600, amount: 1.4e5, deposit: 10e5, days: 5, img: 'ecr-pool', land: 4600, facing: 'East', parking: '2 covered', furnishing: 'Fully furnished', near: near('Beach: 600 m', 'ECR main road: 350 m', 'Nearest hospital: 3 km') },
  { deal: 'Buy', cond: 'Used', title: 'Balcony house with garden', area: 'Besant Nagar', type: 'House', beds: 4, sqft: 3100, amount: 410e5, days: 6, img: 'besant-house', land: 2400, facing: 'North', age: 18, parking: '2 open', approval: 'CMDA', near: near('Beach: 700 m', 'Bus terminus: 900 m', 'Nearest school: 500 m') },
  { deal: 'Lease', cond: 'Used', title: 'Bright flat with a long hall', area: 'Adyar', type: 'Apartment', beds: 3, sqft: 1720, amount: 32e5, days: 7, img: 'adyar-bright', floor: '3rd of 4', facing: 'South', age: 12, parking: '1 covered', furnishing: 'Semi-furnished', near: near('Adyar signal: 1.1 km', 'Park: 450 m', 'Nearest hospital: 900 m') },
  { deal: 'Buy', cond: 'New', title: 'Independent house, white walls', area: 'Tambaram', type: 'House', beds: 3, sqft: 1850, amount: 92e5, days: 8, img: 'tambaram-house', land: 1500, facing: 'East', parking: '1 covered', approval: 'DTCP', near: near('Railway station: 3 km', 'Bus stop: 600 m', 'Nearest school: 1.2 km') },
  { deal: 'Rent', cond: 'Used', title: 'Plant-filled flat near the beach', area: 'Besant Nagar', type: 'Apartment', beds: 1, sqft: 640, amount: 17500, deposit: 1e5, days: 8, img: 'besant-studio', floor: '1st of 3', facing: 'East', age: 20, parking: '1 open', furnishing: 'Semi-furnished', near: near('Beach: 500 m', 'Bus terminus: 700 m', 'Nearest school: 800 m') },
  { deal: 'Buy', cond: 'New', title: 'White terrace villa', area: 'ECR', type: 'Villa', beds: 4, sqft: 3800, amount: 290e5, days: 9, img: 'ecr-white', land: 4800, facing: 'South', parking: '2 covered', approval: 'DTCP', near: near('Beach: 650 m', 'ECR main road: 400 m', 'Nearest hospital: 3.2 km') },
  { deal: 'Rent', cond: 'Used', title: 'Family flat close to the mall', area: 'Velachery', type: 'Apartment', beds: 2, sqft: 1060, amount: 26e3, deposit: 1.5e5, days: 10, img: 'velachery-living', floor: '2nd of 4', facing: 'North', age: 8, parking: '1 covered', furnishing: 'Fully furnished', near: near('Shopping mall: 850 m', 'Railway station: 1.3 km', 'Nearest school: 600 m') },
  { deal: 'Lease', cond: 'Used', title: 'Compact flat for two', area: 'Mylapore', type: 'Apartment', beds: 1, sqft: 610, amount: 9e5, days: 11, img: 'mylapore-bedroom', floor: '1st of 3', facing: 'West', age: 17, parking: '1 open', furnishing: 'Semi-furnished', near: near('Railway station: 700 m', 'Bus stop: 200 m', 'Nearest hospital: 1 km') },
  { deal: 'Buy', cond: 'Used', title: 'Family flat with twin balconies', area: 'Anna Nagar', type: 'Apartment', beds: 3, sqft: 1480, amount: 126e5, days: 12, img: 'annanagar-block', uds: 690, floor: '1st of 4', facing: 'North', age: 12, parking: '1 covered', approval: 'CMDA', near: near('Metro station: 900 m', 'Nearest school: 450 m', 'Nearest hospital: 1.2 km') },
  { deal: 'Rent', cond: 'New', title: 'New flat near the tech parks', area: 'OMR', type: 'Apartment', beds: 3, sqft: 1420, amount: 36e3, deposit: 2e5, days: 13, img: 'omr-living', floor: '8th of 12', facing: 'East', parking: '1 covered', furnishing: 'Semi-furnished', near: near('Tech park: 900 m', 'OMR main road: 400 m', 'Nearest school: 1.5 km') },
  { deal: 'Lease', cond: 'Used', title: 'Terrace villa with sea breeze', area: 'ECR', type: 'Villa', beds: 3, sqft: 3200, amount: 45e5, days: 14, img: 'ecr-terrace', land: 4000, facing: 'East', age: 4, parking: '2 covered', furnishing: 'Semi-furnished', near: near('Beach: 900 m', 'ECR main road: 500 m', 'Nearest school: 2 km') },
  { deal: 'Rent', cond: 'Used', title: 'Courtyard house under the trees', area: 'ECR', type: 'House', beds: 3, sqft: 2950, amount: 85e3, deposit: 6e5, days: 15, img: 'injambakkam', land: 3600, facing: 'West', age: 5, parking: '2 covered', furnishing: 'Fully furnished', near: near('Beach: 1.2 km', 'ECR main road: 550 m', 'Nearest school: 1.4 km') },
].map((l, i) => ({ ...l, id: `ZB-${101 + i}` }))

export const filterLots = (lots, f) => {
  const [min, max] = BUDGETS[f.deal][f.budget] ?? [0, Infinity]
  const beds = parseInt(f.beds) || 0
  return lots.filter(
    (l) =>
      (f.deal === ANY.deal || l.deal === f.deal) &&
      (f.area === ANY.area || l.area === f.area) &&
      (f.type === ANY.type || l.type === f.type) &&
      (f.cond === ANY.cond || l.cond === f.cond) &&
      (!beds || (beds === 4 ? l.beds >= 4 : l.beds === beds)) &&
      l.amount >= min &&
      l.amount < max,
  )
}

const SORT_BY = {
  Newest: (a, b) => a.days - b.days,
  'Lowest price': (a, b) => a.amount - b.amount,
  Largest: (a, b) => b.sqft - a.sqft,
}
export const SORTS = Object.keys(SORT_BY)
// Paid pins stay on top whatever the sort.
export const sortLots = (lots, by) => [...lots].sort((a, b) => !!b.pinned - !!a.pinned || SORT_BY[by](a, b))

export const rupees = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`
export const money = (n) => (n >= 1e7 ? `₹${+(n / 1e7).toFixed(2)} crore` : n >= 1e5 ? `₹${+(n / 1e5).toFixed(2)} lakh` : rupees(n))
export const price = (l) => money(l.amount) + (l.deal === 'Rent' ? ' a month' : '')
export const terms = (l) =>
  ({ Buy: () => `${rupees(l.amount / l.sqft)} per sq ft`, Rent: () => `${money(l.deposit)} deposit`, Lease: () => 'Refundable, no rent' })[l.deal]()
export const sqft = (n) => `${n.toLocaleString('en-IN')} sq ft`
export const grounds = (n) => +(n / 2400).toFixed(2) // 1 ground = 2,400 sq ft
export const landArea = (n) => `${sqft(n)} (${grounds(n)} ${n <= 2400 ? 'ground' : 'grounds'})`
export const posted = (l) => (l.days === 0 ? 'today' : l.days === 1 ? 'yesterday' : `${l.days} days ago`)
export const ask = (l) => `Hi, I saw your ${l.title}, ${l.area} (${l.id}) on ${SITE}. Is it still available?`

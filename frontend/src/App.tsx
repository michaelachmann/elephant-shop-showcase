import './App.css'

type Elephant = {
  id: string
  name: string
  species: string
  origin: string
  weight: string
  height: string
  temperament: string
  range: string
  price: number
  availability: 'available' | 'reserved'
  description: string
  specialty: string
  image: string
}

const elephants: Elephant[] = [
  {
    id: 'savanna-guardian',
    name: 'Savanna Guardian',
    species: 'African Savanna',
    origin: 'Okavango Cooperative, Botswana',
    weight: '5,400 kg',
    height: '3.4 m at shoulder',
    temperament: 'Steady & observant',
    range: '45 km roaming radius',
    price: 285000,
    availability: 'available',
    description:
      'Flagship bull bred for photographic safari outfits needing presence, discipline, and reliability.',
    specialty: 'Guided safari formation work',
    image:
      'https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'misty-grove',
    name: 'Misty Grove Matriarch',
    species: 'Asian Forest',
    origin: 'Periyar Reserve, India',
    weight: '3,600 kg',
    height: '2.7 m at shoulder',
    temperament: 'Calm & empathetic',
    range: '30 km roaming radius',
    price: 247500,
    availability: 'reserved',
    description:
      'Premier family guide with proven record supporting conservation education and cultural showcases.',
    specialty: 'Immersive cultural programming',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'delta-ranger',
    name: 'Delta Ranger Duo',
    species: 'African Riverine Pair',
    origin: 'Lower Zambezi, Zambia',
    weight: '4,800 kg avg',
    height: '3.1 m at shoulder',
    temperament: 'Playful but attentive',
    range: '60 km roaming radius',
    price: 392000,
    availability: 'available',
    description:
      'Bonded pair trained for wetland experiences, synchronized shows, and ecological research support.',
    specialty: 'Aquatic field logistics & shows',
    image:
      'https://images.unsplash.com/photo-1507120410856-1f35574c3b45?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ember-calf',
    name: 'Ember Calf Collective',
    species: 'Asian Juvenile Cohort',
    origin: 'Chiang Mai Sanctuary, Thailand',
    weight: '1,100 kg avg',
    height: '1.6 m at shoulder',
    temperament: 'Curious & quick learning',
    range: '20 km roaming radius',
    price: 168000,
    availability: 'available',
    description:
      'Curated group of three calves imprinted for mindful play zones, children’s programming, and therapy.',
    specialty: 'Youth therapy partnerships',
    image:
      'https://images.unsplash.com/photo-1471189641895-16c58a695bcb?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'high-plains',
    name: 'High Plains Vanguard',
    species: 'African Desert',
    origin: 'Kaokoveld, Namibia',
    weight: '4,200 kg',
    height: '3.0 m at shoulder',
    temperament: 'Independent & resilient',
    range: '80 km roaming radius',
    price: 301000,
    availability: 'available',
    description:
      'Future-ready expedition leader acclimated to arid venues, capable of long supply runs and demos.',
    specialty: 'Desert research support',
    image:
      'https://images.unsplash.com/photo-1505765050516-f72dcac9c60e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'aurora-line',
    name: 'Aurora Line Ensemble',
    species: 'Hybrid Heritage Herd',
    origin: 'Transfrontier Corridor, Kenya/Tanzania',
    weight: '4,950 kg avg',
    height: '3.2 m at shoulder',
    temperament: 'Expressive & show-ready',
    range: '55 km roaming radius',
    price: 415000,
    availability: 'reserved',
    description:
      'Five-elephant performance collective choreographed for cinematic work and boutique resort debuts.',
    specialty: 'Media and resort premieres',
    image:
      'https://images.unsplash.com/photo-1510906594845-bc082582c8cc?auto=format&fit=crop&w=900&q=80',
  },
]

const assurances = [
  {
    title: 'Conservation-first sourcing',
    detail: 'We partner with sanctuaries reinvesting 12% of proceeds into wild roaming corridors.',
  },
  {
    title: 'Lifetime habitat planning',
    detail: 'Architectural blueprints, enrichment plans, and veterinary staffing models included.',
  },
  {
    title: 'Logistics concierge',
    detail: 'Permits, charter routing, and acclimation journeys orchestrated by our relocation pilots.',
  },
]

const logisticsHighlights = [
  { label: 'Global move windows', value: '4 per month' },
  { label: 'Average acclimation', value: '18 days' },
  { label: 'Nutritional kits packed', value: '2.3 tons each trip' },
  { label: 'Insurance coverage', value: '$8M standard' },
]

const experiencePillars = [
  'Boutique safari launches',
  'Resort storytelling',
  'Education & therapy partnerships',
  'Research-grade telemetry',
]

const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

function App() {
  return (
    <div className="page">
      <header className="hero">
        <p className="eyebrow">Elephant Outfitters · Est. 1972</p>
        <h1>Premium elephants for bold conservation-driven brands</h1>
        <p className="lede">
          Curate Asian and African elephants with bespoke training, travel logistics, and on-site
          habitat teams so your park, resort, or research program can open with confidence.
        </p>
        <div className="hero-actions">
          <button type="button" className="primary-btn">
            Design my herd plan
          </button>
          <button type="button" className="ghost-btn">
            Download sourcing brief
          </button>
        </div>
        <div className="stat-grid">
          <StatCard value="146" label="Successful relocations" />
          <StatCard value="24" label="Active partner habitats" />
          <StatCard value="12 yr" label="Average trainer tenure" />
          <StatCard value="98%" label="Client renewal rate" />
        </div>
      </header>

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Curated inventory</p>
            <h2>Flagship herd dispatch</h2>
            <p>
              Each elephant ships with telemetry harnesses, enrichment routines, and a rotating care
              crew drawn from our pilot sanctuaries.
            </p>
          </div>
          <div className="pill-row">
            {experiencePillars.map((item) => (
              <span key={item} className="pill">
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="elephant-grid">
          {elephants.map((elephant) => (
            <ElephantCard key={elephant.id} elephant={elephant} />
          ))}
        </div>
      </section>

      <section className="section assurance">
        <div className="section-heading">
          <div>
            <p className="eyebrow">White-glove delivery</p>
            <h2>From runway to rainforest</h2>
            <p>
              Deploy our in-house relocation pilots and veterinary architects to move elephants
              safely while your team focuses on storytelling and guest experience.
            </p>
          </div>
        </div>
        <div className="assurance-grid">
          {assurances.map((assurance) => (
            <article key={assurance.title} className="assurance-card">
              <h3>{assurance.title}</h3>
              <p>{assurance.detail}</p>
            </article>
          ))}
        </div>
        <div className="logistics-grid">
          {logisticsHighlights.map((item) => (
            <div key={item.label} className="logistics-card">
              <p className="logistics-value">{item.value}</p>
              <p className="logistics-label">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section cta-panel">
        <div>
          <p className="eyebrow">Ready for a herding prototype?</p>
          <h2>Book a sourcing lab</h2>
          <p>
            Walk through veterinary dossiers, match elephants to your footprint, and align on
            transport timing with a 45-minute remote session.
          </p>
        </div>
        <div className="cta-actions">
          <button type="button" className="primary-btn">
            Hold a time
          </button>
          <button type="button" className="ghost-btn">
            Email our scouts
          </button>
        </div>
      </section>
    </div>
  )
}

function ElephantCard({ elephant }: { elephant: Elephant }) {
  return (
    <article className="elephant-card">
      <div className="image-wrapper">
        <img src={elephant.image} alt={`${elephant.name} elephant`} loading="lazy" />
        <span className={`status ${elephant.availability}`}>{elephant.availability}</span>
      </div>
      <div className="card-body">
        <div className="card-heading">
          <p className="eyebrow small">{elephant.species}</p>
          <h3>{elephant.name}</h3>
          <p className="origin">{elephant.origin}</p>
        </div>
        <p className="description">{elephant.description}</p>
        <ul className="spec-list">
          <li>
            <span>Weight</span>
            <strong>{elephant.weight}</strong>
          </li>
          <li>
            <span>Height</span>
            <strong>{elephant.height}</strong>
          </li>
          <li>
            <span>Temperament</span>
            <strong>{elephant.temperament}</strong>
          </li>
          <li>
            <span>Daily range</span>
            <strong>{elephant.range}</strong>
          </li>
        </ul>
        <div className="card-footer">
          <div>
            <p className="price-label">Investment</p>
            <p className="price">{priceFormatter.format(elephant.price)}</p>
          </div>
          <div className="specialty">
            <span>Signature</span>
            <strong>{elephant.specialty}</strong>
          </div>
        </div>
        <button type="button" className="ghost-btn full">
          Review dossier
        </button>
      </div>
    </article>
  )
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="stat-card">
      <p className="stat-value">{value}</p>
      <p className="stat-label">{label}</p>
    </div>
  )
}

export default App

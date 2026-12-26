import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import Lighthouse from './Lighthouse.jsx'
import WhatsApp from './WhatsApp.jsx'
import { ANY, SITE, AREAS, BUDGETS, DEALS, TYPES } from './data.js'

const ease = [0.16, 1, 0.3, 1]
const LINKS = [
  ['#listings', 'Listings'],
  ['#areas', 'Localities'],
  ['#services', 'Services'],
  ['#advertise', 'Advertise'],
]

const Chevron = () => (
  <svg className="chevron" aria-hidden="true" width="14" height="14" viewBox="0 0 14 14"><path d="M2 4.5l5 5 5-5" /></svg>
)

function Field({ label, value, options, onChange, disabled, className = '' }) {
  return (
    <label className={`field ${className}`}>
      <span>{label}</span>
      <select value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
      <Chevron />
    </label>
  )
}

export default function Hero({ filters, set, count, onSearch }) {
  const [menu, setMenu] = useState(false)
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])

  return (
    <div className="hero" ref={ref} id="top">
      <motion.div className="hero-bg" style={{ y }}>
        <motion.div className="hero-zoom" initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease }}>
          {/* .scene keeps the photo's aspect ratio, so the beam stays pinned to the lighthouse */}
          <div className="scene">
            <picture>
              <source media="(max-width: 640px)" srcSet="/img/hero-phone.webp" />
              <img src="/img/hero.webp" alt="Marina Beach at dusk, with the lighthouse and city lights along the shore" fetchPriority="high" />
            </picture>
            <Lighthouse />
          </div>
        </motion.div>
      </motion.div>
      <div className="hero-shade" aria-hidden="true" />

      <header>
        <a href="#top" className="logo">{SITE}</a>
        <button type="button" className="menu-btn" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="nav" onClick={() => setMenu(!menu)}>
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24"><path d={menu ? 'M5 5l14 14M19 5L5 19' : 'M3 8h18M3 16h18'} /></svg>
        </button>
        <nav id="nav" aria-label="Main" className={menu ? 'open' : ''} onClick={() => setMenu(false)}>
          {LINKS.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          <WhatsApp className="pill" message={`Hi ${SITE}, I’d like to list my property for free.`}>List for free</WhatsApp>
        </nav>
      </header>

      <main>
        <h1 aria-label="Talk straight to the owner">
          {['Talk', 'straight', 'to', 'the', 'owner'].map((w, i) => (
            <span key={w} aria-hidden="true" className={i > 1 ? 'strong' : ''}>
              {i === 2 && <br className="phone-only" />}
              <span className="word">
                <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.15 + i * 0.07, ease }}>{w}</motion.span>
              </span>{' '}
            </span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.55, ease }}>
          Homes and plots to buy, rent or lease across Chennai. Zero brokerage, with the owner’s number on every listing.
        </motion.p>

        <motion.div className="search-wrap" initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.65, ease }}>
          <div className="tabs">
            {[ANY.deal, ...Object.keys(DEALS)].map((deal) => (
              <button key={deal} type="button" aria-pressed={filters.deal === deal} onClick={() => set({ deal, budget: ANY.budget })}>
                {filters.deal === deal && <motion.i layoutId="tab" aria-hidden="true" transition={{ duration: 0.45, ease }} />}
                <span>{deal}</span>
              </button>
            ))}
          </div>
          <form className="search" role="search" aria-label="Property search" onSubmit={(e) => { e.preventDefault(); onSearch() }}>
            <Field className="wide" label="Locality" value={filters.area} options={[ANY.area, ...AREAS]} onChange={(area) => set({ area })} />
            <Field label="Property type" value={filters.type} options={[ANY.type, ...TYPES]} onChange={(type) => set({ type })} />
            <Field label="Bedrooms" value={filters.beds} options={[ANY.beds, '1 BHK', '2 BHK', '3 BHK', '4+ BHK']} onChange={(beds) => set({ beds })} />
            <Field label="Condition" value={filters.cond} options={[ANY.cond, 'New', 'Used']} onChange={(cond) => set({ cond })} />
            {/* sale prices and rents need different bands, so this waits for a tab */}
            <Field className="budget" label="Budget" disabled={filters.deal === ANY.deal} value={filters.budget} options={[ANY.budget, ...Object.keys(BUDGETS[filters.deal])]} onChange={(budget) => set({ budget })} />
            <button className="go">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="6" /><path d="M13 13l5 5" /></svg>
              Show {count} {count === 1 ? 'listing' : 'listings'}
            </button>
          </form>
        </motion.div>

        <div className="chips">
          {['OMR', 'ECR', 'Velachery', 'Anna Nagar', 'Tambaram'].map((area, i) => (
            <motion.button key={area} type="button" aria-pressed={filters.area === area} onClick={() => set({ area: filters.area === area ? ANY.area : area })}
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.95 + i * 0.06, ease }}>
              {area}
            </motion.button>
          ))}
        </div>
      </main>
    </div>
  )
}

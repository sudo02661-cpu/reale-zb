import { memo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Hero from './Hero.jsx'
import Listings from './Listings.jsx'
import Detail from './Detail.jsx'
import Project from './Project.jsx'
import WhatsApp from './WhatsApp.jsx'
import { ANY, SITE, AREAS, LOTS, filterLots } from './data.js'

const rise = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
}
const ease = [0.16, 1, 0.3, 1]

const SERVICES = [
  ['Home loans', 'Eligibility, paperwork and bank follow-up.'],
  ['Document checks', 'Title, encumbrance certificate and approvals reviewed.'],
  ['Interiors', 'Kitchens, wardrobes and full homes.'],
  ['Packers and movers', 'Moves within Chennai and out of town.'],
]

const PLANS = [
  ['Owner listing', 'Free', 'Your photos, price and number, on the site and on Instagram.', 'Send your property', `Hi ${SITE}, I’d like to list my property for free.`],
  ['Featured property', 'Paid weekly', 'Pinned to the top of the homepage or a locality page. For builders, promoters and urgent sales.', 'Feature a property', `Hi ${SITE}, I’d like to feature a property.`],
  ['Local partner', 'Paid monthly', 'A card between listings and a place under services, for one business in each trade.', 'Become a partner', `Hi ${SITE}, I’d like to advertise as a local partner.`],
]

const FAQ = [
  ['Is it really zero brokerage?', `Yes. You call or message the owner yourself, and ${SITE} takes nothing from either side of the deal.`],
  ['Who pays for the site, then?', 'Builders and local businesses who pay to be seen first. Every paid place is labelled.'],
  ['What does lease mean here?', 'You pay the owner one refundable lump sum and live there without monthly rent. You get it back when the lease ends.'],
  ['What do DTCP and CMDA approved mean?', 'The layout or building plan has been cleared by the planning authority. Ask the owner for the approval number and check it before you pay.'],
  ['What should I check before paying an advance?', 'See the property in person, ask for the title deed and a recent encumbrance certificate, and have the documents reviewed.'],
]

// Opening a property only changes App's own state, so the page behind it shouldn't re-render.
const Page = memo(function Page({ onOpen }) {
  const [filters, setFilters] = useState(ANY)
  const set = (patch) => setFilters((f) => ({ ...f, ...patch }))
  const lots = filterLots(LOTS, filters)
  const toListings = () => document.getElementById('listings').scrollIntoView()

  return (
    <>
      <Hero filters={filters} set={set} count={lots.length} onSearch={toListings} />
      <Project />
      <Listings lots={lots} filters={filters} reset={() => setFilters(ANY)} onOpen={onOpen} />

      <section className="wrap" id="areas" aria-labelledby="areas-h">
        <h2 id="areas-h">Pick a locality</h2>
        <ul className="areas">
          {AREAS.map((area, i) => {
            const here = LOTS.filter((l) => l.area === area)
            return (
              <motion.li key={area} {...rise} transition={{ duration: 0.6, delay: (i % 2) * 0.06, ease }}>
                <button type="button" onClick={() => { setFilters({ ...ANY, area }); toListings() }}>
                  <img src={`/img/${here[0].img}.webp`} alt="" loading="lazy" />
                  <b>{area}</b>
                  <span>{here.length} {here.length === 1 ? 'listing' : 'listings'}</span>
                </button>
              </motion.li>
            )
          })}
        </ul>
      </section>

      <section className="wrap services" id="services" aria-labelledby="services-h">
        <h2 id="services-h">Help with the rest of the move</h2>
        <ul>
          {SERVICES.map(([title, text], i) => (
            <motion.li key={title} {...rise} transition={{ duration: 0.7, delay: i * 0.08, ease }}>
              <h3>{title}</h3>
              <p className="muted">{text}</p>
              <a href="#advertise">Your business here</a>
            </motion.li>
          ))}
        </ul>
      </section>

      <section className="how" id="advertise" aria-labelledby="advertise-h">
        <div className="wrap">
          <h2 id="advertise-h">Owners list for free. Businesses pay to be seen first.</h2>
          <ul className="steps">
            {PLANS.map(([title, cost, text, action, message], i) => (
              <motion.li key={title} {...rise} transition={{ duration: 0.7, delay: i * 0.1, ease }}>
                <motion.i aria-hidden="true" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 + i * 0.18, ease }} />
                <h3>{title}</h3>
                <strong>{cost}</strong>
                <p>{text}</p>
                <WhatsApp className="btn line" message={message}>{action}</WhatsApp>
              </motion.li>
            ))}
          </ul>
          <div className="faq" id="faq">
            <h2>Before you call</h2>
            <div>
              {FAQ.map(([q, a]) => <details key={q} name="faq"><summary>{q}</summary><p>{a}</p></details>)}
            </div>
          </div>
        </div>
      </section>

      {/* Swap for the AdSense tag once traffic is worth it. */}
      <aside className="ad" aria-label="Advertisement"><span>Advertisement</span><div>Google ad space</div></aside>

      <footer id="contact">
        <motion.div className="contact" {...rise} transition={{ duration: 0.8, ease }}>
          <h2>Got a property to sell or let?</h2>
          <p>Send us the photos and price. Buyers and tenants call you directly.</p>
          <WhatsApp message={`Hi ${SITE}, I’d like to list my property. Here are the details: `}>List it on WhatsApp</WhatsApp>
        </motion.div>
        <div className="foot">
          <a href="#top" className="logo">{SITE}</a>
          <p>Demo site with sample listings and photos.</p>
        </div>
      </footer>

      <WhatsApp className="float" message={`Hi ${SITE}, I have a question about a listing.`}>
        <span><b>Chat with us</b>On WhatsApp</span>
      </WhatsApp>
    </>
  )
})

export default function App() {
  const [lot, setLot] = useState(null)
  return (
    <>
      <Page onOpen={setLot} />
      <AnimatePresence>{lot && <Detail key={lot.id} lot={lot} onClose={() => setLot(null)} />}</AnimatePresence>
    </>
  )
}

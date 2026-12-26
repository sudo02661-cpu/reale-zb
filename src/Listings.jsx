import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'motion/react'
import { ANY, DEALS, LOTS, SORTS, grounds, posted, price, sortLots, sqft, terms } from './data.js'
import Contact from './Contact.jsx'
import WhatsApp from './WhatsApp.jsx'

const ease = [0.16, 1, 0.3, 1]
const FIRST = 8 // rows before "Show all"

export const facts = (l) => [l.area, l.beds ? `${l.beds} BHK ${l.type.toLowerCase()}` : l.type, sqft(l.sqft)].join(', ')

function Row({ ref, lot, active, onActive, onOpen }) {
  return (
    <motion.li ref={ref} layout="position" className={`row ${active ? 'active' : ''}`}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, layout: { duration: 0.45, ease } }}
      // a thin line across mid-screen: whichever row is on it owns the photo
      onViewportEnter={onActive} viewport={{ margin: '-50% 0px -49% 0px' }}
      // scrolling under a resting mouse also fires this, with no movement, so ignore that
      onPointerMove={(e) => (e.movementX || e.movementY) && onActive()} onFocus={onActive}>
      <motion.div className="row-photo" initial={{ clipPath: 'inset(18% 6% 18% 6% round 18px)' }} whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 18px)' }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.9, ease }}>
        <img src={`/img/${lot.img}.webp`} alt="" loading="lazy" width="1200" height="900" />
      </motion.div>
      <p className="size"><b>{lot.beds || grounds(lot.land)}</b><span>{lot.beds ? 'BHK' : 'ground'}</span></p>
      <div className="row-main">
        <h3><button type="button" onClick={() => onOpen(lot)}>{lot.title}</button></h3>
        <p className="muted">{facts(lot)}</p>
        <p className="tags">
          {lot.pinned && <b className="hot">Urgent sale</b>}
          <b>{DEALS[lot.deal]}</b><b>{lot.cond}</b>
          {(lot.approval || lot.furnishing) && <b>{lot.approval ? `${lot.approval} approved` : lot.furnishing}</b>}
        </p>
      </div>
      <div className="row-price">
        <strong>{price(lot)}</strong>
        <em>{terms(lot)}</em>
      </div>
      <Contact lot={lot} />
    </motion.li>
  )
}

const ADS = {
  loan: ['Need a home loan for this one?', 'Check your eligibility with our banking partner before you call the owner.', 'Check eligibility', 'Hi, I’d like to check my home loan eligibility.'],
  move: ['Moving in soon?', 'Get a quote from our packers and movers partner, anywhere in Chennai.', 'Get a quote', 'Hi, I’d like a quote for moving home.'],
}

// The paid slot for a local business, sitting between owner listings.
function Sponsor({ ref, ad }) {
  const [title, text, action, message] = ADS[ad]
  return (
    <motion.li ref={ref} layout="position" className="sponsor" initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}>
      <div>
        <span>Sponsored: your ad here</span>
        <h3>{title}</h3>
        <p className="muted">{text}</p>
      </div>
      <WhatsApp message={message}>{action}</WhatsApp>
    </motion.li>
  )
}

// The pinned photo. Each new home wipes up over the last one.
function Stage({ lot, onOpen }) {
  const ref = useRef(null)
  const near = useInView(ref, { once: true, margin: '600px' })
  useEffect(() => {
    if (near) LOTS.forEach((l) => { new Image().src = `/img/${l.img}.webp` })
  }, [near])

  return (
    <div className="stage" ref={ref} onClick={() => onOpen(lot)}>
      <AnimatePresence initial={false}>
        <motion.div key={lot.id} className="stage-photo"
          initial={{ clipPath: 'inset(100% 0% 0% 0%)' }} animate={{ clipPath: 'inset(0% 0% 0% 0%)' }} exit={{ opacity: 0.99 }} transition={{ duration: 0.75, ease }}>
          <motion.img src={`/img/${lot.img}.webp`} alt="" loading="lazy" initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ duration: 1.1, ease }} />
        </motion.div>
      </AnimatePresence>
      <p className="stage-note">Listed by the owner {posted(lot)}</p>
    </div>
  )
}

export default function Listings({ lots, filters, reset, onOpen }) {
  const [sort, setSort] = useState(SORTS[0])
  const [all, setAll] = useState(false)
  const [activeId, setActiveId] = useState(null)
  const filtered = Object.keys(ANY).some((k) => filters[k] !== ANY[k])
  const sorted = sortLots(lots, sort)
  const shown = all ? sorted : sorted.slice(0, FIRST)
  const active = shown.find((l) => l.id === activeId) ?? shown[0]
  const adAfter = Math.min(2, shown.length) - 1

  return (
    <section className="wrap" id="listings" aria-labelledby="listings-h">
      <div className="section-head">
        <div>
          <h2 id="listings-h">Direct from owners</h2>
          <p className="muted" aria-live="polite">
            {lots.length} {lots.length === 1 ? 'listing' : 'listings'} {filters.area === ANY.area ? 'across Chennai' : `in ${filters.area}`}, zero brokerage
            {filtered && <button type="button" className="link" onClick={reset}>Clear filters</button>}
          </p>
        </div>
        <label className="sort">Sort by
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            {SORTS.map((s) => <option key={s}>{s}</option>)}
          </select>
          <svg className="chevron" aria-hidden="true" width="14" height="14" viewBox="0 0 14 14"><path d="M2 4.5l5 5 5-5" /></svg>
        </label>
      </div>
      {active ? (
        <div className="calendar">
          <div>
            <ul>
              <AnimatePresence mode="popLayout" initial={false}>
                {shown.flatMap((l, i) => [
                  <Row key={l.id} lot={l} active={l === active} onActive={() => setActiveId(l.id)} onOpen={onOpen} />,
                  i === adAfter && <Sponsor key="ad" ad={filters.deal === 'Rent' ? 'move' : 'loan'} />,
                ].filter(Boolean))}
              </AnimatePresence>
            </ul>
            {shown.length < lots.length && <button type="button" className="btn line more" onClick={() => setAll(true)}>Show all {lots.length} listings</button>}
          </div>
          <Stage lot={active} onOpen={onOpen} />
        </div>
      ) : (
        <div className="empty">
          <h3>No listings match this search</h3>
          <p className="muted">Try a wider budget or another locality.</p>
          <button type="button" className="btn" onClick={reset}>Show all listings</button>
        </div>
      )}
    </section>
  )
}

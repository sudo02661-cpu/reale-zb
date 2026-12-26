import { useLayoutEffect, useRef } from 'react'
import { motion } from 'motion/react'
import Contact from './Contact.jsx'
import { facts } from './Listings.jsx'
import { DEALS, SITE, landArea, money, posted, price, sqft, terms } from './data.js'

const ease = [0.16, 1, 0.3, 1]

// What an agent would typically charge, so the visitor sees what zero brokerage is worth.
const saving = (l) => ({ Buy: `Saves about ${money(l.amount * 0.01)} at 1%`, Rent: `Saves about ${money(l.amount)}, one month’s rent` })[l.deal]

const Rows = ({ rows }) => (
  <dl>
    {rows.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
  </dl>
)

export default function Detail({ lot, onClose }) {
  const ref = useRef(null)
  // Closing before the node leaves the page hands focus back to the card that opened it.
  useLayoutEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  const plot = lot.type === 'Plot'
  const sections = [
    ['The property', <>
      <Rows rows={[
        ['Built-up area', !plot && sqft(lot.sqft)],
        ['UDS (undivided share)', lot.uds && sqft(lot.uds)],
        ['Land area', lot.land && landArea(lot.land)],
        ['Floor', lot.floor],
        ['Facing', lot.facing],
        ['Age of building', lot.age && `${lot.age} years`],
        ['Parking', lot.parking],
        ['Furnishing', lot.furnishing],
        ['Road width', lot.road],
        ['Approval', lot.approval],
      ]} />
      {lot.uds && <p className="hint">UDS is the share of the land registered in your name. Banks look at it for loans, and it sets your stake if the building is ever redeveloped.</p>}
    </>],
    ['Paying the owner', <>
      <Rows rows={{
        Buy: [['Asking price', price(lot)], ['Price per sq ft', terms(lot).replace(' per sq ft', '')], ['Brokerage', '₹0']],
        Rent: [['Monthly rent', money(lot.amount)], ['Refundable deposit', lot.deposit && money(lot.deposit)], ['Brokerage', '₹0']],
        Lease: [['Refundable lease amount', price(lot)], ['Lease period', '2 years'], ['Monthly rent', 'None'], ['Brokerage', '₹0']],
      }[lot.deal]} />
      <p className="hint">{lot.deal === 'Lease' ? 'You pay one lump sum, live there without monthly rent, and get it back when the lease ends.' : 'You deal with the owner directly. Visit and check the papers before you pay anything.'}</p>
    </>],
    ['Nearby', <Rows rows={lot.near} />],
  ]

  return (
    <dialog ref={ref} className="drawer" aria-labelledby="detail-h" onCancel={(e) => { e.preventDefault(); onClose() }} onClose={onClose}>
      <motion.div className="drawer-shade" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} />
      {/* a whole transform string, not x, so the browser runs the slide off the main thread */}
      <motion.div className="drawer-panel" initial={{ transform: 'translateX(100%)' }} animate={{ transform: 'translateX(0%)' }} exit={{ transform: 'translateX(100%)', transition: { duration: 0.3, ease: [0.4, 0, 1, 1] } }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
        <div className="drawer-head">
          <span>{DEALS[lot.deal]} by owner</span>
          <button type="button" className="close" aria-label="Close" onClick={onClose}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" /></svg>
          </button>
        </div>
        <div className="drawer-scroll" tabIndex={-1}>
          <div className="drawer-photo">
            <img src={`/img/${lot.img}.webp`} alt="" decoding="async" />
          </div>
          <div className="drawer-body">
            <h2 id="detail-h">{lot.title}</h2>
            <p className="muted">{facts(lot)}</p>
            <div className="drawer-price">
              <div><span>{{ Buy: 'Asking price', Rent: 'Rent', Lease: 'Lease amount' }[lot.deal]}</span><strong>{price(lot)}</strong></div>
              <div><span>Brokerage</span><b>₹0</b><em>{saving(lot)}</em></div>
            </div>
            <ol className="dates">
              <li><span>Condition</span><b>{lot.cond}</b></li>
              <li className="next"><span>Contact</span><b>Owner</b></li>
              <li><span>Listed</span><b>{posted(lot)}</b></li>
            </ol>
            {sections.map(([title, body]) => (
              <section key={title}>
                <h3>{title}</h3>
                {body}
              </section>
            ))}
            <a className="link insta" href={`https://www.instagram.com/${SITE}/`} target="_blank" rel="noreferrer">See more on Instagram</a>
          </div>
        </div>
        <div className="drawer-cta"><Contact lot={lot} /></div>
      </motion.div>
    </dialog>
  )
}

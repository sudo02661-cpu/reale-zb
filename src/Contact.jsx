import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import WhatsApp, { NUMBER } from './WhatsApp.jsx'
import { ask } from './data.js'

const Phone = () => (
  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24"><path d="M5 3h4l2 5-2.5 1.8a12 12 0 0 0 5.7 5.7L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" /></svg>
)

// Demo owners have no real numbers: Call shows a masked one unless VITE_WHATSAPP_NUMBER is set.
export default function Contact({ lot }) {
  const [shown, setShown] = useState(false)
  return (
    <div className="contact-owner">
      <WhatsApp className="btn green" message={ask(lot)}>WhatsApp owner</WhatsApp>
      {NUMBER ? <a className="btn line" href={`tel:+${NUMBER}`}><Phone />Call owner</a> : (
        <button type="button" className="btn line" onClick={() => setShown(true)}>
          <Phone />
          <span className="flip" aria-live="polite">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={shown} initial={{ y: '110%' }} animate={{ y: 0 }} exit={{ y: '-110%' }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
                {shown ? '98XXX XXXXX' : 'Call owner'}
              </motion.span>
            </AnimatePresence>
          </span>
        </button>
      )}
    </div>
  )
}

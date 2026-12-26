import { useEffect, useRef } from 'react'
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react'
import WhatsApp from './WhatsApp.jsx'

const PLAN = [
  ['Site visits', 'Daily, 10 am to 6 pm', 'Walk through a finished 2 BHK and 3 BHK.'],
  ['Approvals', 'RERA number here', 'CMDA-approved plan, with papers open to inspect.'],
  ['Handover', 'Ready now', 'Completed block, with covered parking for every flat.'],
]

function CountUp({ to }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, margin: '-80px' })
  const still = useReducedMotion()
  useEffect(() => {
    if (!seen || still) return
    const run = animate(0, to, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => { ref.current.textContent = Math.round(v) } })
    return () => run.stop()
  }, [seen, still, to])
  return <span ref={ref}>{to}</span>
}

// The paid slot for a builder or promoter.
export default function Project() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const line = useTransform(scrollYProgress, [0.25, 0.6], [0, 1])

  return (
    <section className="featured" id="featured" ref={ref} aria-labelledby="featured-h">
      <div className="featured-photo">
        <motion.img src="/img/omr-corner.webp" alt="Corner view of the finished apartment block" style={{ y, scale: 1.18 }} loading="lazy" />
      </div>
      <div className="featured-panel">
        <p className="badge">Featured project</p>
        <h2 id="featured-h">New 2 and 3 BHK flats on OMR</h2>
        <p className="featured-meta">1,080 to 1,520 sq ft, sold directly by the builder.</p>
        <div className="closing">
          <span>Starting from</span>
          <strong>₹<CountUp to={62} /> lakh</strong>
        </div>
        <ol className="plan">
          <motion.i aria-hidden="true" style={{ scaleY: line }} />
          {PLAN.map(([title, when, text], i) => (
            <motion.li key={title} initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}>
              <h3>{title}</h3><span className="when">{when}</span><p>{text}</p>
            </motion.li>
          ))}
        </ol>
        <div className="actions">
          <WhatsApp className="btn green" message="Hi, I saw your new flats on OMR. Can I book a site visit?">WhatsApp the builder</WhatsApp>
          <a className="btn ghost" href="#advertise">Feature your project</a>
        </div>
      </div>
    </section>
  )
}

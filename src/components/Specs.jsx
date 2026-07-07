import { motion } from 'framer-motion';
import { SPECS } from '../data/features';
import './Specs.css';

/** Technical specification grid. */
export default function Specs() {
  return (
    <section className="specs" id="specs">
      <h2 className="section-title">
        Technical <span>Specifications</span>
      </h2>
      <p className="section-sub">Flight-article performance envelope.</p>
      <div className="specs-grid">
        {SPECS.map((spec, i) => (
          <motion.div
            key={spec.label}
            className="spec-card"
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: i * 0.07, duration: 0.5 }}
          >
            <div className="spec-label">{spec.label}</div>
            <div className="spec-value">{spec.value}</div>
            <div className="spec-detail">{spec.detail}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

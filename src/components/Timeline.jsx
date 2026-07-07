import { motion } from 'framer-motion';
import { TIMELINE } from '../data/features';
import './Timeline.css';

/** Vertical design-process timeline with scroll-in animations. */
export default function Timeline() {
  return (
    <section className="timeline" id="timeline">
      <h2 className="section-title">
        Design <span>Process</span>
      </h2>
      <p className="section-sub">From napkin sketch to EVA qualification.</p>
      <div className="timeline-track">
        {TIMELINE.map((item, i) => (
          <motion.div
            key={item.phase}
            className="timeline-item"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: i * 0.08, duration: 0.55 }}
          >
            <div className="timeline-dot" />
            <div className="timeline-content">
              <div className="timeline-meta">
                <span className="timeline-phase">{item.phase}</span>
                <span className="timeline-date">{item.date}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

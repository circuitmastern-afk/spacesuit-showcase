import { motion } from 'framer-motion';
import { FEATURES } from '../data/features';
import './Features.css';

/**
 * Feature cards. Selecting a card focuses the 3D viewer camera on the
 * corresponding part of the suit and shows a pulsing highlight marker.
 */
export default function Features({ activeFeature, onSelect }) {
  return (
    <section className="features" id="features">
      <h2 className="section-title">
        Suit <span>Systems</span>
      </h2>
      <p className="section-sub">
        Select a system to highlight it on the 3D model above.
      </p>
      <div className="features-grid">
        {FEATURES.map((feature, i) => {
          const isActive = activeFeature?.id === feature.id;
          return (
            <motion.button
              key={feature.id}
              className={`feature-card ${isActive ? 'active' : ''}`}
              onClick={() => onSelect(isActive ? null : feature)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -4 }}
            >
              <span className="feature-index">0{i + 1}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <span className="feature-link">
                {isActive ? '● HIGHLIGHTED ON MODEL' : '○ VIEW ON MODEL'}
              </span>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}

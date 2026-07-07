import { useState } from 'react';
import { motion } from 'framer-motion';
import './Contact.css';

/** Contact section with a styled form (client-side only). */
export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true); // Wire this to your backend / form service when deploying.
  };

  return (
    <section className="contact" id="contact">
      <h2 className="section-title">
        Establish <span>Contact</span>
      </h2>
      <p className="section-sub">
        Interested in the project, collaboration, or press? Send a transmission.
      </p>
      <motion.form
        className="contact-form"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
      >
        <div className="contact-row">
          <input type="text" placeholder="NAME" required aria-label="Name" />
          <input type="email" placeholder="EMAIL" required aria-label="Email" />
        </div>
        <textarea
          placeholder="MESSAGE"
          rows={5}
          required
          aria-label="Message"
        />
        <button className="neon-btn" type="submit">
          {sent ? 'Transmission Sent ✓' : 'Send Transmission'}
        </button>
      </motion.form>
      <footer className="site-footer">
        PROJECT EVA-X — CUSTOM SPACESUIT PROGRAM · {new Date().getFullYear()}
      </footer>
    </section>
  );
}

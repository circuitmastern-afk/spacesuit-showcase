import { useState } from 'react';
import { motion } from 'framer-motion';
import './Gallery.css';

/**
 * Gallery grid. Drop your renders/photos into `public/gallery/`
 * named 01.jpg … 06.jpg. Slots without an image show a styled
 * holographic placeholder frame.
 */
const GALLERY_ITEMS = [
  { src: '/gallery/01.jpg', caption: 'Helmet assembly render' },
  { src: '/gallery/02.jpg', caption: 'Torso hard-shell detail' },
  { src: '/gallery/03.jpg', caption: 'Glove articulation study' },
  { src: '/gallery/04.jpg', caption: 'Life-support backpack' },
  { src: '/gallery/05.jpg', caption: 'Vacuum chamber testing' },
  { src: '/gallery/06.jpg', caption: 'Full suit integration' },
];

function GalleryItem({ item, index }) {
  const [failed, setFailed] = useState(false);

  return (
    <motion.figure
      className="gallery-item"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: index * 0.06, duration: 0.5 }}
    >
      {failed ? (
        <div className="gallery-placeholder">
          <span>IMG {String(index + 1).padStart(2, '0')}</span>
          <small>Add {item.src.replace('/', 'public/')}</small>
        </div>
      ) : (
        <img
          src={item.src}
          alt={item.caption}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
      <figcaption>{item.caption}</figcaption>
    </motion.figure>
  );
}

export default function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <h2 className="section-title">
        Mission <span>Gallery</span>
      </h2>
      <p className="section-sub">
        Renders and photos from the build. Replace the images in{' '}
        <code>public/gallery/</code> with your own.
      </p>
      <div className="gallery-grid">
        {GALLERY_ITEMS.map((item, i) => (
          <GalleryItem key={item.src} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { GALLERY_ITEMS } from '../data/projectData';

export default function GallerySection() {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section id="gallery" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Site Gallery</span>
          <h2 className="section-title">
            Layout Infrastructure &amp; Neighbourhood Greens
          </h2>
          <p className="section-desc">
            Explore on-site infrastructure—from the gated stone entrance and 40-ft blacktop roads
            to the landscaped central park. Click any photo to enlarge.
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="gallery-card"
              onClick={() => setActiveIndex(idx)}
            >
              <div className="gallery-img-wrap">
                <img src={item.src} alt={item.alt} loading="lazy" />
                <span className="gallery-tag">{item.tag}</span>
              </div>
              <div className="gallery-caption">
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeItem && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-media">
              <img src={activeItem.src} alt={activeItem.alt} />
            </div>
            <div className="lightbox-footer">
              <div>
                <strong>{activeItem.title}</strong>
                <div style={{ fontSize: 13, color: '#64748b' }}>{activeItem.subtitle}</div>
              </div>
              <div className="lightbox-controls">
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() =>
                    setActiveIndex((activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
                  }
                >
                  Prev
                </button>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length)}
                >
                  Next
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => setActiveIndex(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

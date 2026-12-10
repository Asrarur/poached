import { useEffect } from 'react';
import { vizLarge } from '../data/viz.js';
import './Lightbox.css';

export default function Lightbox({ items, index, onChange, onClose }) {
  const item = items[index];
  const src = item.src || vizLarge(item.slug);
  const title = item.title || item.project;
  const year = item.year;

  const prev = () => onChange((index - 1 + items.length) % items.length);
  const next = () => onChange((index + 1) % items.length);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  });

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <button className="lightbox__close" aria-label="Close" onClick={onClose}>
        ×
      </button>
      <button
        className="lightbox__nav lightbox__nav--prev"
        aria-label="Previous image"
        onClick={(e) => {
          e.stopPropagation();
          prev();
        }}
      >
        ‹
      </button>
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={src} alt={title} />
        <figcaption>
          {title} {year && <span>{year}</span>}
        </figcaption>
      </figure>
      <button
        className="lightbox__nav lightbox__nav--next"
        aria-label="Next image"
        onClick={(e) => {
          e.stopPropagation();
          next();
        }}
      >
        ›
      </button>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { heroSlugs, vizItems, vizLarge } from '../data/viz.js';
import './Hero.css';

const INTERVAL = 5000;
const slides = heroSlugs.map((slug) => vizItems.find((v) => v.slug === slug));

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => clearTimeout(t);
  }, [index]);

  return (
    <section className="hero" aria-label="Featured visualizations">
      {slides.map((s, i) => (
        <div
          key={s.slug}
          className={`hero__slide ${i === index ? 'is-active' : ''}`}
          style={{ backgroundImage: `url(${vizLarge(s.slug)})` }}
          role="img"
          aria-label={s.project}
          aria-hidden={i !== index}
        />
      ))}

      <div className="hero__shade" />

      <div className="hero__caption">
        <span className="hero__project">{slides[index].project}</span>
        <span className="hero__year">{slides[index].year}</span>
      </div>

      <div className="hero__dots">
        {slides.map((s, i) => (
          <button
            key={s.slug}
            className={i === index ? 'is-active' : ''}
            aria-label={`Show slide ${i + 1}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}

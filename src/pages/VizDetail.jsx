import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { vizItems, getVizProjectRenders, vizLarge, vizThumb } from '../data/viz.js';
import Lightbox from '../components/Lightbox.jsx';
import './VizDetail.css';

export default function VizDetail() {
  const { slug } = useParams();
  const item = vizItems.find((v) => v.slug === slug) || vizItems[0];
  const otherRenders = getVizProjectRenders(item.projectKey, item.slug);
  const [open, setOpen] = useState(null);

  const youtubeEmbed = `https://www.youtube.com/embed/${item.youtubeId}?rel=0`;
  const youtubeWatch = `https://www.youtube.com/watch?v=${item.youtubeId}`;

  return (
    <div className="viz-detail">
      <section className="viz-detail__hero">
        <img src={vizLarge(item.slug)} alt={item.project} />
        <div className="viz-detail__hero-shade" />
        <div className="viz-detail__hero-caption">
          <Link to="/viz" className="viz-detail__back">
            ← Viz
          </Link>
          <h1>{item.project}</h1>
          <span>{item.year}</span>
        </div>
      </section>

      {otherRenders.length > 0 && (
        <section className="viz-detail__gallery" aria-label={`More renders from ${item.project}`}>
          <h2 className="section-title">Project Renders</h2>
          <div className="viz-detail__grid">
            {otherRenders.map((r, i) => (
              <button
                key={r.slug}
                className="viz-detail__tile"
                onClick={() => setOpen(i)}
                aria-label={`${r.project} render ${i + 1}`}
              >
                <img src={vizThumb(r.slug)} alt={r.project} loading={i < 8 ? 'eager' : 'lazy'} />
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="viz-detail__video" aria-label="Project film">
        <div className="viz-detail__video-head">
          <h2 className="section-title">Film</h2>
          <a href={youtubeWatch} target="_blank" rel="noopener noreferrer" className="viz-detail__yt-link">
            Watch on YouTube →
          </a>
        </div>
        <div className="viz-detail__player">
          <iframe
            src={youtubeEmbed}
            title={`${item.project} film`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </section>

      {open !== null && <Lightbox items={otherRenders} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </div>
  );
}

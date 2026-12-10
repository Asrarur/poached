import { Link } from 'react-router-dom';
import { projects, projectImage } from '../data/projects.js';
import './Featured.css';

// The 4 most recent projects (projects.js is ordered newest first).
const featured = projects.slice(0, 4);

export default function Featured() {
  return (
    <section className="featured" id="featured">
      <h2 className="section-title">Featured</h2>
      <div className="featured__grid">
        {featured.map((p) => (
          <Link key={p.id} to={`/projects#${p.id}`} className="featured__tile">
            <img src={projectImage(p.id)} alt={p.title} loading="lazy" />
            <div className="featured__info">
              <span className="featured__title">{p.title}</span>
              <span className="featured__meta">
                {p.type} — {p.year}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

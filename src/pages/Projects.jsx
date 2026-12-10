import { Link } from 'react-router-dom';
import { projects, projectImage } from '../data/projects.js';
import './Projects.css';

export default function Projects() {
  return (
    <div className="projects">
      {projects.map((p, i) => (
        <section key={p.id} id={p.id} className={`project ${i % 2 === 1 ? 'project--reverse' : ''}`}>
          <Link to={`/projects/${p.id}`} className="project__image" aria-label={`Open ${p.title}`}>
            <img src={projectImage(p.id)} alt={p.title} loading={i === 0 ? 'eager' : 'lazy'} />
          </Link>
          <div className="project__text">
            <span className="project__index">{String(i + 1).padStart(2, '0')}</span>
            <h2 className="project__title">
              <Link to={`/projects/${p.id}`}>{p.title}</Link>
            </h2>
            <dl className="project__meta">
              <div>
                <dt>Location</dt>
                <dd>{p.location}</dd>
              </div>
              <div>
                <dt>Year</dt>
                <dd>{p.year}</dd>
              </div>
              <div>
                <dt>Type</dt>
                <dd>{p.type}</dd>
              </div>
            </dl>
            <p className="project__desc">{p.description}</p>
            <Link to={`/projects/${p.id}`} className="project__link">
              View Project →
            </Link>
          </div>
        </section>
      ))}
    </div>
  );
}

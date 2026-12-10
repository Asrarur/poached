import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { projects, projectGallery } from '../data/projects.js';
import Lightbox from '../components/Lightbox.jsx';
import './ProjectDetail.css';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id) || projects[0];
  const images = projectGallery(project.id);
  const [open, setOpen] = useState(null);

  return (
    <div className="project-detail">
      <header className="project-detail__header">
        <Link to="/projects" className="project-detail__back">
          ← Projects
        </Link>
        <div className="project-detail__heading">
          <h1>{project.title}</h1>
          <p className="project-detail__meta">
            {project.location} — {project.type} — {project.year}
          </p>
        </div>
        <p className="project-detail__desc">{project.description}</p>
      </header>

      <div className="project-detail__grid">
        {images.map((img, i) => (
          <button
            key={i}
            className="project-detail__tile"
            onClick={() => setOpen(i)}
            aria-label={`${project.title} image ${i + 1}`}
          >
            <img src={img.src} alt={`${project.title} ${i + 1}`} loading={i < 8 ? 'eager' : 'lazy'} />
          </button>
        ))}
      </div>

      {open !== null && <Lightbox items={images} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </div>
  );
}

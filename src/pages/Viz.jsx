import { Link } from 'react-router-dom';
import { vizItems, vizThumb } from '../data/viz.js';
import './Viz.css';

export default function Viz() {
  return (
    <div className="viz">
      <div className="viz__grid">
        {vizItems.map((v, i) => (
          <Link key={v.slug} to={`/viz/${v.slug}`} className="viz__tile" aria-label={`${v.project}, ${v.year}`}>
            <img src={vizThumb(v.slug)} alt={v.project} loading={i < 8 ? 'eager' : 'lazy'} />
            <span className="viz__info">
              <span className="viz__project">{v.project}</span>
              <span className="viz__year">{v.year}</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

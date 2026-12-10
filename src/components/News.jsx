import { vizThumb } from '../data/viz.js';

// Placeholder news items — replace with real updates.
const news = [
  {
    date: 'November 2026',
    title: 'Khulshi Hills visualization series released',
    excerpt: 'A new set of renders explores the hillside residences at dusk, capturing light, landscape and material.',
    image: 'khulshi-hills-9',
  },
  {
    date: 'September 2026',
    title: 'Poached shortlisted for regional design award',
    excerpt: 'Our work on the Andarkilla Jam-e Mosque has been shortlisted in the cultural buildings category.',
    image: 'andarkilla-mosque-14',
  },
  {
    date: 'June 2026',
    title: 'Studio expands with new visualization team',
    excerpt: 'We welcome four new artists to the studio as we grow our animation and real-time capabilities.',
    image: 'edison-desdemona-5',
  },
];

export default function News() {
  return (
    <section className="news" id="news">
      <h2 className="section-title">News</h2>
      <div className="news__grid">
        {news.map((n) => (
          <article key={n.title} className="news__card">
            <div className="news__image">
              <img src={vizThumb(n.image)} alt="" loading="lazy" />
            </div>
            <span className="news__date">{n.date}</span>
            <h3 className="news__title">{n.title}</h3>
            <p className="news__excerpt">{n.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

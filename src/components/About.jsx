import { vizThumb } from '../data/viz.js';

export default function About() {
  return (
    <section className="about" id="about">
      <h2 className="section-title">About</h2>
      <div className="about__body">
        <p className="about__lead">
          Poached is an architecture and visualization studio creating buildings, interiors and images that are
          rooted in place, climate and the everyday lives of the people who use them.
        </p>
        <div className="about__cols">
          <p>
            Founded in Dhaka, the studio works across residential, commercial, cultural and hospitality projects —
            from early concept and masterplanning through to detailed design and delivery.
          </p>
          <p>
            Alongside our architectural practice, our visualization team produces renders and films that help
            clients, developers and communities see a project clearly long before it is built.
          </p>
        </div>
      </div>
      <img className="about__image" src={vizThumb('odcj-2')} alt="Poached studio work" loading="lazy" />
    </section>
  );
}

import { ArrowUpRight, Medal, ShieldCheck, Users } from 'lucide-react';

export default function Achievements() {
  return (
    <section className="section container achievements-page">
      <div className="section-heading achievements-heading">
        <div>
          <p className="eyebrow">PROGRESS WITH PURPOSE</p>
          <h2>Our students are moving towards service.</h2>
        </div>
        <p className="section-aside">
          Every successful student reflects the discipline, courage, and consistent effort
          built through preparation at Netaji Defence Academy.
        </p>
      </div>
      <div className="achievement-stats">
        <article>
          <Users size={34} strokeWidth={1.4} />
          <strong>100+</strong>
          <h3>Successful students</h3>
          <p>Students have completed their preparation journey at our academy.</p>
        </article>
        <article>
          <ShieldCheck size={34} strokeWidth={1.4} />
          <strong>5+</strong>
          <h3>Service pathways</h3>
          <p>
            Our students are progressing towards leading Defence, police, and public
            service careers.
          </p>
        </article>
        <article>
          <Medal size={34} strokeWidth={1.4} />
          <strong>One goal</strong>
          <h3>Serve with pride</h3>
          <p>
            We prepare disciplined, confident, and responsible young citizens for national
            service.
          </p>
        </article>
      </div>
      <div className="information-panel achievement-panel">
        <h2>Where our students are serving</h2>
        <p>
          Our students have reached higher levels and are building careers in the
          following services:
        </p>
        <ul className="achievement-services">
          <li>Police</li>
          <li>Indian Navy</li>
          <li>Indian Army</li>
          <li>Indian Air Force</li>
          <li>Paramilitary Forces</li>
          <li>Other government services</li>
        </ul>
        <p>
          We are proud of every student who continues to work hard, uphold discipline, and
          serve the nation. Their progress inspires the next generation of aspirants to
          believe in their own potential.
        </p>
        <a className="text-link" href="/registration">
          Start your preparation journey <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}

import { PROJECTS } from '../content/projects';
import { T, useLang } from '../i18n';
import Reveal from './Reveal';

export default function Projects() {
  const lang = useLang();
  return (
    <section id="projects" className="wrap">
      <Reveal as="h2" from="left"><T en="Things I’ve built" zh="我做过的东西" /></Reveal>
      {PROJECTS.map((p, i) => (
        <Reveal key={p.name} as="article" from="up" className={`project ${i % 2 ? 'deep' : 'ice'}`}>
          <Reveal from={i % 2 ? 'right' : 'left'} className="shot">
            <img src={p.image} width="2000" height="1500" loading="lazy" alt={lang === 'en' ? p.alt.en : p.alt.zh} />
          </Reveal>
          <div className="about-project">
            <h3>{p.name}</h3>
            <p><T {...p.about} /></p>
            <ul className="points">
              {p.points.map((point) => <li key={point.en}><T {...point} /></li>)}
            </ul>
            <ul className="tech">
              {p.tech.map(([logo, label]) => (
                <li key={logo}><img src={`/logos/${logo}.svg`} alt="" width="22" height="22" />{label}</li>
              ))}
            </ul>
            <a className="btn" href={p.code}><T en="See the code" zh="看代码" /></a>
          </div>
        </Reveal>
      ))}
    </section>
  );
}

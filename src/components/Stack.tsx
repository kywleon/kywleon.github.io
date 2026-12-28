import type { CSSProperties } from 'react';
import { CORE, GROUPS } from '../content/stack';
import { T } from '../i18n';
import Reveal from './Reveal';

function Tiles({ names, big }: { names: [logo: string, label: string][]; big?: boolean }) {
  return names.map(([logo, label], i) => (
    <li key={logo} className={big ? 'tile big' : 'tile'} style={{ '--i': i } as CSSProperties}>
      <img src={`/logos/${logo}.svg`} alt="" width="48" height="48" />
      <span>{label}</span>
    </li>
  ));
}

export default function Stack() {
  return (
    <Reveal as="section" from="up" id="stack" className="panel navy">
      <div className="wrap">
        <h2><T en="My tech stack" zh="我的技术栈" /></h2>
        <p className="lead"><T en="Languages, frameworks and tools I’ve built with." zh="我用过的语言、框架和工具。" /></p>
        <Reveal as="ul" from="group" className="core"><Tiles names={CORE} big /></Reveal>
        <div className="groups">
          {GROUPS.map(({ title, names }) => (
            <Reveal key={title.en} from="group" className="group">
              <h3><T {...title} /></h3>
              <ul><Tiles names={names} /></ul>
            </Reveal>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

import { useEffect } from 'react';
import { setLang, T, useLang } from '../i18n';

export default function Header() {
  const lang = useLang();

  useEffect(() => {
    document.title = lang === 'en' ? 'Kwok Yew Weng, software developer' : 'Kwok Yew Weng，软件开发者';
  }, [lang]);

  return (
    <header className="top">
      <div className="wrap bar">
        <a className="me" href="#home">Kwok Yew Weng</a>
        <nav aria-label="Main">
          <a href="#stack"><T en="Stack" zh="技术" /></a>
          <a href="#projects"><T en="Projects" zh="项目" /></a>
          <a href="#journey"><T en="Journey" zh="历程" /></a>
          <a href="#contact"><T en="Contact" zh="联系" /></a>
        </nav>
        <button id="lang" type="button" onClick={() => setLang(lang === 'en' ? 'zh-Hans' : 'en')}>
          <T en="中文" zh="English" />
        </button>
      </div>
    </header>
  );
}

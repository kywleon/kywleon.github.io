import { T } from '../i18n';
import Auction from './Auction';
import FloatingLogos from './FloatingLogos';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap hero-grid">
        <div className="hello">
          <h1>
            <T
              en={<>Hi, I’m Yew&nbsp;Weng.<br />I build web products from plan to launch.</>}
              zh={<>你好，我是 Yew&nbsp;Weng。<br />我做 web 产品，从规划做到上线。</>}
            />
          </h1>
          <p>
            <T
              en="I’m a software developer in Malaysia with 6 years of solid experience in both backend and frontend. Every job has meant a new stack, so whatever the language, framework or library, I get up to speed fast and build it well."
              zh="我是马来西亚的软件开发者，做了 6 年，后端和前端都很有经验。每份工作用的技术都不一样，所以不管什么语言、框架或 library，我都能很快上手，而且做得好。"
            />
          </p>
          <div className="cta">
            <a className="btn" href="#projects"><T en="See my projects" zh="看我的项目" /></a>
            <a className="btn quiet" href="#contact"><T en="Say hello" zh="联系我" /></a>
          </div>
        </div>
        <div className="stage">
          <FloatingLogos />
          <Auction />
        </div>
      </div>
    </section>
  );
}

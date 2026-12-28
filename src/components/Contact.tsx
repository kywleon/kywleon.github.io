import { T } from '../i18n';
import Reveal from './Reveal';

export default function Contact() {
  return (
    <Reveal as="footer" from="up" id="contact" className="panel navy">
      <div className="wrap">
        <h2><T en="Got something to build? Let’s talk." zh="有东西想做？来聊聊。" /></h2>
        <a className="mail" href="mailto:kywleon@gmail.com">kywleon@gmail.com</a>
        <p><a href="https://github.com/kywleon">github.com/kywleon</a></p>
      </div>
    </Reveal>
  );
}

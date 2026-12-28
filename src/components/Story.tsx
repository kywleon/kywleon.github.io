import { T } from '../i18n';
import Reveal from './Reveal';

export default function Story() {
  return (
    <section className="wrap story">
      <Reveal as="p" from="left">
        <T
          en="I started in 2020 with WordPress sites. Then I led a small frontend team, helped launch a financing platform for small businesses, and now I maintain an HR platform and build new features for it."
          zh="我从 2020 年做 WordPress 网站开始，后来带过一个前端小组，参与上线一个中小企业融资平台，现在维护一个 HR 平台，也为它开发新功能。"
        />
      </Reveal>
      <Reveal as="p" from="right" className="second">
        <T
          en="What I enjoy most is working across teams and seeing a product all the way through. I do that in Mandarin, English and Bahasa Malaysia."
          zh="我最喜欢的，是和不同团队合作，把一个产品从头做到尾。我可以用华语、英语和马来语工作。"
        />
      </Reveal>
    </section>
  );
}

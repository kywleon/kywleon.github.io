import type { Text } from '../i18n';

/* Newest first. */
export const JOBS: { company: string; when: Text; role: Text; about: Text }[] = [
  {
    company: 'Lightman Consulting Sdn\u00a0Bhd',
    when: { en: 'Mar 2025 – now', zh: '2025 年 3 月至今' },
    role: { en: 'Senior Software Developer', zh: '高级软件开发' },
    about: {
      en: 'I maintain Worksy, the company’s HR platform, tracing production issues to their cause and fixing them. I also develop new feature modules, such as HRDF and Training, and turn designs into frontend pages. I set up Claude Code to help with tickets, and I review its changes before they go any further.',
      zh: '主要负责维护公司的 HR 平台 Worksy，找出线上问题的原因并修复。也开发新的功能模块，例如 HRDF 和 Training，并把设计稿做成前端页面。另外，我设置了 Claude Code 协助处理 ticket，它改的代码都要先经过我检查。',
    },
  },
  {
    company: 'Cloud Kinetics Sdn\u00a0Bhd',
    when: { en: 'Sep 2023 – Feb 2025', zh: '2023 年 9 月 – 2025 年 2 月' },
    role: { en: 'Senior Software Developer', zh: '高级软件开发' },
    about: {
      en: 'I worked on imSME, an online platform for Credit Guarantee Corporation Malaysia that helps small businesses find and apply for financing. In a team of four senior developers, I designed the database and built backend APIs and user access control, from planning through to launch.',
      zh: '参与开发 imSME，这是 Credit Guarantee Corporation Malaysia 的线上平台，帮助中小企业寻找和申请融资。团队有四位高级开发，我负责设计数据库、开发后端 API 和用户权限控制，从规划一直做到上线。',
    },
  },
  {
    company: 'Envision Digital Technologies Sdn\u00a0Bhd',
    when: { en: 'Apr 2021 – Aug 2023', zh: '2021 年 4 月 – 2023 年 8 月' },
    role: { en: 'PHP Developer, then Frontend Team Lead', zh: 'PHP 开发，后升任前端组长' },
    about: {
      en: 'I built web and mobile pages for an iGaming product, including the wallet, transaction history and game lists. I was then promoted to Frontend Team Lead, assigning tasks to 3–4 junior developers and following up on their work. Later I also wrote automated tests.',
      zh: '为 iGaming 产品开发网页和手机版页面，包括钱包、交易记录和游戏列表。之后升任前端组长，带领三四位初级开发，分配任务并跟进进度。后期也负责写自动化测试。',
    },
  },
  {
    company: 'FPLE Sdn\u00a0Bhd',
    when: { en: 'Jul 2020 – Feb 2021', zh: '2020 年 7 月 – 2021 年 2 月' },
    role: { en: 'Junior WordPress Developer', zh: '初级 WordPress 开发' },
    about: {
      en: 'I built WordPress websites for clients, including online stores, landing pages and informational sites. I set up new sites on my own, from installation to launch, and edited theme code to match what each client needed.',
      zh: '用 WordPress 为客户制作网站，包括网店、landing page 和资讯网站。我独立搭建新网站，从安装到上线，也会按客户的要求修改主题代码。',
    },
  },
];

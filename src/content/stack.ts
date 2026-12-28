import type { Text } from '../i18n';

type Tech = [logo: string, label: string];

/* Logo names are the files in public/logos. */
export const CORE: Tech[] = [
  ['php', 'PHP'],
  ['laravel', 'Laravel'],
  ['vuejs', 'Vue.js'],
  ['javascript', 'JavaScript'],
  ['mysql', 'MySQL'],
];

export const GROUPS: { title: Text; names: Tech[] }[] = [
  {
    title: { en: 'Backend', zh: '后端' },
    names: [
      ['nodejs', 'Node.js'],
      ['express', 'Express'],
      ['pusher', 'Pusher'],
      ['wordpress', 'WordPress'],
      ['woocommerce', 'WooCommerce'],
    ],
  },
  {
    title: { en: 'Frontend', zh: '前端' },
    names: [
      ['typescript', 'TypeScript'],
      ['react', 'React'],
      ['html5', 'HTML'],
      ['css3', 'CSS'],
    ],
  },
  {
    title: { en: 'Data', zh: '数据' },
    names: [
      ['postgresql', 'PostgreSQL'],
      ['redis', 'Redis'],
      ['prisma', 'Prisma'],
    ],
  },
  {
    title: { en: 'Testing', zh: '测试' },
    names: [
      ['mocha', 'Mocha'],
      ['jest', 'Jest'],
      ['vitest', 'Vitest'],
      ['sonarqube', 'SonarQube'],
    ],
  },
  {
    title: { en: 'Shipping and teamwork', zh: '部署与协作' },
    names: [
      ['docker', 'Docker'],
      ['aws', 'AWS'],
      ['linux', 'Linux'],
      ['jenkins', 'Jenkins'],
      ['git', 'Git'],
      ['jira', 'Jira'],
      ['claude', 'Claude Code'],
    ],
  },
];

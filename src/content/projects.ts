import type { Text } from '../i18n';

type Project = {
  name: string;
  image: string;
  alt: Text;
  about: Text;
  points: Text[];
  tech: [logo: string, label: string][];
  code: string;
};

export const PROJECTS: Project[] = [
  {
    name: 'Bidding App',
    image: '/bidding-app.jpg',
    alt: {
      en: 'Bidding App: a live auction with a countdown, the current bid and the bid history',
      zh: 'Bidding App：进行中的竞价，有倒计时、当前出价和出价记录',
    },
    about: {
      en: 'A live auction for several bidders at once. When someone bids, everyone sees the new price straight away.',
      zh: '可以多人同时参加的实时竞价。有人出价，所有人马上看到新价格。',
    },
    points: [
      {
        en: 'Bids arrive over WebSocket, so the page never reloads.',
        zh: '出价通过 WebSocket 推送，页面不用刷新。',
      },
      {
        en: 'Money is stored as whole cents, so comparing bids never hits a rounding error.',
        zh: '金额以整数“分”储存，比较出价时不会有小数误差。',
      },
    ],
    tech: [['laravel', 'Laravel'], ['vuejs', 'Vue.js'], ['mysql', 'MySQL'], ['pusher', 'Pusher']],
    code: 'https://github.com/kywleon/bidding-app',
  },
  {
    name: 'SleekFlow Todo App',
    image: '/todo-app.jpg',
    alt: {
      en: 'SleekFlow Todo App: a task list with priorities, a blocked task and a weekly recurring task',
      zh: 'SleekFlow Todo App：任务列表，有优先级、被卡住的任务和每周重复的任务',
    },
    about: {
      en: 'A todo list where tasks repeat and wait for each other. I built it as an interview project for SleekFlow.',
      zh: '任务会重复、也会互相等待的 todo list。这是我为 SleekFlow 面试做的项目。',
    },
    points: [
      {
        en: 'Edits that would leave two tasks waiting on each other forever are rejected.',
        zh: '如果修改会让两个任务永远互相等待，系统会拒绝。',
      },
      {
        en: 'Filtering and sorting took under 50 ms in my test with 10,000 tasks.',
        zh: '我用 10,000 个任务测试，筛选和排序都在 50 ms 以内。',
      },
    ],
    tech: [['typescript', 'TypeScript'], ['express', 'Express'], ['prisma', 'Prisma'], ['vuejs', 'Vue.js']],
    code: 'https://github.com/kywleon/sleekflow-todo-app',
  },
];

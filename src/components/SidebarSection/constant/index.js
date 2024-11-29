import {
  affiliate,
  // chestAndCard,
  // coinflip,
  // crash,
  // dice,
  faq,
  favourite,
  // gems,
  // hilo,
  // keno,
  // limbo,
  livesupport,
  logout,
  // mines,
  notice,
  // plinko,
  // poker,
  profile,
  promotions,
  // provablyfair,
  // roulette,
  // seed,
  setting,
  slots,
  task,
  tickets,
  // tower,
  transactions,
  vip,
  // wheel,
} from '@/assets/svg';

export const sidebarData = [
  {
    id: 1,
    title: 'Profile',
    icon: profile,
    type: 'dropdown',
    options: [
      {
        icon: profile,
        title: 'My Info',
        url: 'my-account',
        button: true,
      },
      {
        icon: setting,
        title: 'Setting',
        url: '/setting',
      },
      {
        title: 'Notice',
        icon: notice,
        url: 'notice',
        button: true,
      },
      {
        icon: vip,
        title: 'VIP',
        url: '/vip',
      },
      {
        icon: affiliate,
        title: 'Affiliate',
        url: '/affiliate',
      },
      {
        icon: transactions,
        title: 'Transactions',
        url: 'transactions',
        button: true,
      },
      {
        icon: logout,
        title: 'Logout',
        url: 'logout',
        button: true,
      },
    ],
  },

  {
    id: 2,
    title: 'MainNavigation',
    icon: profile,
    type: 'link',
    options: [
      {
        title: 'Promotions',
        icon: promotions,
        url: '/promotions',
      },
      {
        title: 'Favourites',
        icon: favourite,
        url: '/favourites',
      },
      {
        title: 'Task List',
        icon: task,
        url: 'tasklist',
        button: true,
      },
      {
        title: 'Fauset',
        icon: profile,
        url: '/fauset',
      },
      // {
      //   title: 'Chest & Card',
      //   icon: chestAndCard,
      //   url: '/chest&card',
      // },
      // {
      //   title: 'Seed',
      //   icon: seed,
      //   url: 'seed',
      //   button: true,
      // },
      // {
      //   title: 'Provably Fair',
      //   icon: provablyfair,
      //   url: 'provablyfair',
      // },
      {
        title: 'FAQ',
        icon: faq,
        url: '/faq',
      },
    ],
  },
  // {
  //   id: 3,
  //   title: 'Originals',
  //   icon: poker,
  //   type: 'dropdown',
  //   options: [
  //     {
  //       icon: dice,
  //       title: 'Dice',
  //       url: 'dice',
  //     },
  //     {
  //       icon: limbo,
  //       title: 'Limbo',
  //       url: 'limbo',
  //     },
  //     {
  //       icon: crash,
  //       title: 'Crash',
  //       url: 'crash',
  //     },
  //     {
  //       icon: plinko,
  //       title: 'Plinko',
  //       url: 'plinko',
  //     },
  //     {
  //       icon: tower,
  //       title: 'Tower',
  //       url: 'tower',
  //     },
  //     {
  //       icon: keno,
  //       title: 'Keno',
  //       url: 'keno',
  //     },
  //     {
  //       icon: mines,
  //       title: 'Mines',
  //       url: 'mines',
  //     },
  //     {
  //       icon: gems,
  //       title: 'Gems',
  //       url: 'gems',
  //     },
  //     {
  //       icon: hilo,
  //       title: 'Hilo',
  //       url: 'hilo',
  //     },
  //     {
  //       icon: coinflip,
  //       title: 'CoinFlip',
  //       url: 'coinflip',
  //     },
  //     {
  //       icon: notice,
  //       title: 'Super Bird',
  //       url: 'superbird',
  //     },
  //     {
  //       icon: wheel,
  //       title: 'wheel',
  //       url: 'wheel',
  //     },
  //     {
  //       icon: dice,
  //       title: 'Lucky Dice',
  //       url: 'luckydice',
  //     },
  //     {
  //       icon: roulette,
  //       title: 'Roulette Solo',
  //       url: 'roulettesolo',
  //     },
  //     {
  //       icon: poker,
  //       title: 'Black Jack',
  //       url: 'blackjack',
  //     },
  //     {
  //       icon: poker,
  //       title: 'Video Poker',
  //       url: 'videopoker',
  //     },
  //     {
  //       icon: roulette,
  //       title: 'Roulette Multi',
  //       url: 'roulettemulti',
  //     },
  //   ],
  // },
  {
    id: 4,
    title: 'Provider',
    icon: profile,
    type: 'dropdown',
    options: [
      {
        icon: profile,
        title: 'Zeusil',
        url: '/provider/zeusil',
      },
      {
        icon: setting,
        title: 'SweetHoney',
        url: '/provider/sweethoney',
      },
      {
        icon: notice,
        title: 'SpaceCrush',
        url: '/provider/spacecrush',
      },
      {
        icon: profile,
        title: 'FrankenStein',
        url: '/provider/frankenstein',
      },
      {
        icon: setting,
        title: 'Mermaid',
        url: '/provider/tower',
      },
      {
        icon: notice,
        title: 'ZeusSlots',
        url: '/provider/zeusslots',
      },
      {
        icon: setting,
        title: 'Circus',
        url: '/provider/circus',
      },
      {
        icon: notice,
        title: 'Cupid',
        url: '/provider/cupid',
      },
      {
        icon: profile,
        title: 'Pitman',
        url: '/provider/pitman',
      },
      {
        icon: setting,
        title: 'Stone Age',
        url: '/provider/stoneage',
      },
      {
        icon: notice,
        title: 'Panda',
        url: '/provider/panda',
      },
      {
        icon: notice,
        title: 'Wild Rich',
        url: '/provider/wildrich',
      },
      {
        icon: profile,
        title: 'Golden Treasure',
        url: '/provider/goldentreasure',
      },
      {
        icon: setting,
        title: 'Ice Queen',
        url: '/provider/icequeen',
      },
      {
        icon: notice,
        title: 'Kitty House',
        url: '/provider/kittyhouse',
      },
    ],
  },
  {
    id: 5,
    title: 'Casino',
    icon: slots,
    type: 'link',
    options: [
      {
        title: 'Casino',
        icon: slots,
        url: '/casino',
      },
    ],
  },
  {
    id: 6,
    title: 'Category',
    icon: profile,
    type: 'dropdown',
    options: [
      {
        icon: profile,
        title: '777Slots',
        url: '/777slots',
      },
      {
        icon: setting,
        title: 'FrogPrinceSlots',
        url: '/frogprinceslots',
      },
      {
        icon: notice,
        title: 'CinderellaSlots',
        url: '/cinderellaslots',
      },
      {
        icon: profile,
        title: 'OzSlots',
        url: '/ozslots',
      },
      {
        icon: setting,
        title: 'AliceSlots',
        url: '/aliceslots',
      },
      {
        icon: notice,
        title: 'RedHatSlots',
        url: '/redratslots',
      },
      {
        icon: setting,
        title: 'ChinaSlots',
        url: '/chinaslots',
      },
    ],
  },
  {
    id: 7,
    title: 'Live Support',
    icon: livesupport,
    type: 'link',
    options: [
      {
        title: 'Live Support',
        icon: livesupport,
        url: '/livesupport',
      },
    ],
  },
  {
    id: 8,
    title: 'Tickets',
    icon: tickets,
    type: 'link',
    options: [
      {
        title: 'Tickets',
        icon: tickets,
        url: '/tickets',
      },
    ],
  },
];

export const options = [
  {
    label: 'Active',
    value: 'active',
  },
  {
    label: 'Claimed',
    value: 'claimed',
  },
];

export const taskListData = [
  {
    id: 1,
    isActive: true,
    title: 'First Buy Bonus',
    gcValue: 50000,
    treasureChest: null,
    scValue: 5,
    missionTarget: [
      {
        text: '',
      },
      {
        list: [
          {
            point: 'Purchases of more than $10',
          },
          {
            point: 'Complete KYC verification',
          },
        ],
      },
    ],
  },
  {
    id: 2,
    isActive: true,
    title: 'Set Up 2FA',
    gcValue: null,
    treasureChest: null,
    scValue: 0.02,
    missionTarget: [
      {
        text: 'Go to the Settings page, switch to the Two Factor TAB and scan the QR code with Google Validator Settings 2FA',
      },
      {
        list: [],
      },
    ],
  },
  {
    id: 3,
    isActive: true,
    title: 'Follow Twitter',
    gcValue: null,
    treasureChest: null,
    scValue: 0.02,
    missionTarget: [
      {
        text: 'Follow luckybird official twitter, get the latest news and grab the bonus drop in time',
      },
      {
        list: [],
      },
    ],
  },
  {
    id: 4,
    isActive: true,
    title: 'Join Telegram Channel',
    gcValue: null,
    treasureChest: null,
    scValue: 0.02,
    missionTarget: [
      {
        text: 'Join the luckybird telegram channel, and get the bonus drop just in time!',
      },
      {
        list: [],
      },
    ],
  },
  {
    id: 5,
    isActive: true,
    title: 'Time-limited wager bonus',
    gcValue: 200000,
    treasureChest: 10,
    scValue: 20,
    missionTarget: [
      {
        text: 'This task is a special benefit of the cooperative alliance, a user has only one opportunity, valid for 10 days, if not completed on time, the task will automatically disappear',
      },
      {
        list: [
          {
            checkbox: true,
            point: 'Purchase 10$ or more at one time',
            isChecked: true,
          },
          {
            checkbox: true,
            point: 'Complete wager 3000 SC after purchase',
            isChecked: true,
            value: '0/3000',
          },
        ],
      },
    ],
  },
];

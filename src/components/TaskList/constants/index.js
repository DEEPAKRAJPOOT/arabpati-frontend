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

export const activeTaskList = [
  {
    id: 1,
    title: 'First Buy Bonus',
    gcValue: 50000,
    treasureChest: null,
    scValue: 5,
    missionTarget: [
      {
        text: null,
      },
      {
        list: [
          {
            id: 100,
            point: 'Purchases of more than $10',
          },
          {
            id: 101,
            point: 'Complete KYC verification',
          },
        ],
      },
    ],
  },
  {
    id: 2,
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
];
export const claimedTaskList = [
  {
    id: 4,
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
];

import { chestAndCard, notice, peoples, rain, task } from '@/assets/svg';

export const chatNavBtnData = [
  {
    id: 1,
    icon: chestAndCard,
    path: '/',
    tooltip: 'Chest & Card',
  },
  {
    id: 2,
    icon: rain,
    path: '/',
    tooltip: 'Rain',
  },
  {
    id: 3,
    icon: notice,
    path: '/',
    tooltip: 'Notice',
    newNotification: true,
  },
  {
    id: 4,
    icon: task,
    path: '/',
    tooltip: 'Task',
    value: 7,
  },
  {
    id: 5,
    icon: peoples,
    path: '/',
    tooltip: 'Friends',
  },
];

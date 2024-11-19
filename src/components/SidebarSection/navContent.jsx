import React from 'react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '../ui/collapsible';
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenuButton,
  SidebarMenuItem,
} from '../ui/sidebar';
import Image from 'next/image';
import { chevronDown, notice, profile, setting } from '@/assets/svg';
import Link from 'next/link';

const NavContent = () => {
  const sidebarData = [
    {
      id: 1,
      title: 'Profile',
      icon: profile,
      type: 'dropdown',
      options: [
        {
          icon: profile,
          title: 'My Info',
          url: '/myinfo',
        },
        {
          icon: setting,
          title: 'Setting',
          url: '/setting',
        },
        {
          icon: notice,
          title: 'Notice',
          url: '/notice',
        },
        {
          icon: profile,
          title: 'VIP',
          url: '/vip',
        },
        {
          icon: setting,
          title: 'Affiliate',
          url: '/affiliate',
        },
        {
          icon: notice,
          title: 'Transactions',
          url: '/transactions',
        },
        {
          icon: notice,
          title: 'Logout',
          url: '/logout',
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
          icon: profile,
          url: 'promotions',
        },
        {
          title: 'Favourites',
          icon: profile,
          url: 'favourites',
        },
        {
          title: 'Task List',
          icon: profile,
          url: 'tasklist',
        },
        {
          title: 'Fauset',
          icon: profile,
          url: 'fauset',
        },
        {
          title: 'Chest & Card',
          icon: profile,
          url: 'chest&card',
        },
        {
          title: 'Seed',
          icon: profile,
          url: 'seed',
        },
        {
          title: 'Provably Fair',
          icon: profile,
          url: 'provablyfair',
        },
        {
          title: 'FAQ',
          icon: profile,
          url: 'faq',
        },
      ],
    },
    {
      id: 3,
      title: 'Originals',
      icon: profile,
      type: 'dropdown',
      options: [
        {
          icon: profile,
          title: 'Dice',
          url: 'dice',
        },
        {
          icon: setting,
          title: 'Limbo',
          url: 'limbo',
        },
        {
          icon: notice,
          title: 'Crash',
          url: 'crash',
        },
        {
          icon: profile,
          title: 'Plinko',
          url: 'plinko',
        },
        {
          icon: setting,
          title: 'Tower',
          url: 'tower',
        },
        {
          icon: notice,
          title: 'Keno',
          url: 'keno',
        },
        {
          icon: setting,
          title: 'Mines',
          url: 'mines',
        },
        {
          icon: notice,
          title: 'Gems',
          url: 'gems',
        },
        {
          icon: profile,
          title: 'Hilo',
          url: 'hilo',
        },
        {
          icon: setting,
          title: 'CoinFlip',
          url: 'coinflip',
        },
        {
          icon: notice,
          title: 'Super Bird',
          url: 'superbird',
        },
        {
          icon: notice,
          title: 'wheel',
          url: 'wheel',
        },
        {
          icon: profile,
          title: 'Lucky Dice',
          url: 'luckydice',
        },
        {
          icon: setting,
          title: 'Roulette Solo',
          url: 'roulettesolo',
        },
        {
          icon: notice,
          title: 'Black Jack',
          url: 'blackjack',
        },
        {
          icon: setting,
          title: 'Video Poker',
          url: 'videopoker',
        },
        {
          icon: notice,
          title: 'Roulette Multi',
          url: 'roulettemulti',
        },
      ],
    },
    {
      id: 4,
      title: 'Original Slots',
      icon: profile,
      type: 'dropdown',
      options: [
        {
          icon: profile,
          title: 'Dice',
          url: 'dice',
        },
        {
          icon: setting,
          title: 'Limbo',
          url: 'limbo',
        },
        {
          icon: notice,
          title: 'Crash',
          url: 'crash',
        },
        {
          icon: profile,
          title: 'Plinko',
          url: 'plinko',
        },
        {
          icon: setting,
          title: 'Tower',
          url: 'tower',
        },
        {
          icon: notice,
          title: 'Keno',
          url: 'keno',
        },
        {
          icon: setting,
          title: 'Mines',
          url: 'mines',
        },
        {
          icon: notice,
          title: 'Gems',
          url: 'gems',
        },
        {
          icon: profile,
          title: 'Hilo',
          url: 'hilo',
        },
        {
          icon: setting,
          title: 'CoinFlip',
          url: 'coinflip',
        },
        {
          icon: notice,
          title: 'Super Bird',
          url: 'superbird',
        },
        {
          icon: notice,
          title: 'wheel',
          url: 'wheel',
        },
        {
          icon: profile,
          title: 'Lucky Dice',
          url: 'luckydice',
        },
        {
          icon: setting,
          title: 'Roulette Solo',
          url: 'roulettesolo',
        },
        {
          icon: notice,
          title: 'Black Jack',
          url: 'blackjack',
        },
        {
          icon: setting,
          title: 'Video Poker',
          url: 'videopoker',
        },
        {
          icon: notice,
          title: 'Roulette Multi',
          url: 'roulettemulti',
        },
      ],
    },
    {
      id: 5,
      title: 'Slots',
      icon: profile,
      type: 'link',
      options: [
        {
          title: 'Slots',
          icon: profile,
          url: 'slots',
        },
      ],
    },
    {
      id: 6,
      title: 'Classic Slots',
      icon: profile,
      type: 'dropdown',
      options: [
        {
          icon: profile,
          title: 'Dice',
          url: 'dice',
        },
        {
          icon: setting,
          title: 'Limbo',
          url: 'limbo',
        },
        {
          icon: notice,
          title: 'Crash',
          url: 'crash',
        },
        {
          icon: profile,
          title: 'Plinko',
          url: 'plinko',
        },
        {
          icon: setting,
          title: 'Tower',
          url: 'tower',
        },
        {
          icon: notice,
          title: 'Keno',
          url: 'keno',
        },
        {
          icon: setting,
          title: 'Mines',
          url: 'mines',
        },
        {
          icon: notice,
          title: 'Gems',
          url: 'gems',
        },
        {
          icon: profile,
          title: 'Hilo',
          url: 'hilo',
        },
        {
          icon: setting,
          title: 'CoinFlip',
          url: 'coinflip',
        },
        {
          icon: notice,
          title: 'Super Bird',
          url: 'superbird',
        },
        {
          icon: notice,
          title: 'wheel',
          url: 'wheel',
        },
        {
          icon: profile,
          title: 'Lucky Dice',
          url: 'luckydice',
        },
        {
          icon: setting,
          title: 'Roulette Solo',
          url: 'roulettesolo',
        },
        {
          icon: notice,
          title: 'Black Jack',
          url: 'blackjack',
        },
        {
          icon: setting,
          title: 'Video Poker',
          url: 'videopoker',
        },
        {
          icon: notice,
          title: 'Roulette Multi',
          url: 'roulettemulti',
        },
      ],
    },
    {
      id: 7,
      title: 'Live Support',
      icon: profile,
      type: 'link',
      options: [
        {
          title: 'Live Support',
          icon: profile,
          url: 'livesupport',
        },
      ],
    },
    {
      id: 8,
      title: 'Tickets',
      icon: profile,
      type: 'link',
      options: [
        {
          title: 'Tickets',
          icon: profile,
          url: 'tickets',
        },
      ],
    },
  ];
  return (
    <>
      {sidebarData?.map(({ id, icon, title, type, options = {} }, index) => {
        if (type === 'dropdown') {
          return (
            <Collapsible
              key={id}
              defaultOpen={false}
              className="group/collapsible bg-[hsl(var(--header))] rounded mt-3"
            >
              <SidebarGroup className="p-0">
                <SidebarGroupLabel
                  asChild
                  className=" px-3 py-[23px] group-data-[collapsible=icon]:px-[5px]"
                >
                  <CollapsibleTrigger className="hover:bg-blue-900 group-data-[collapsible=icon]:opacity-100 group-data-[collapsible=icon]:mt-0">
                    <Image
                      className="mr-2 group-data-[collapsible=icon]:mr-0"
                      src={icon}
                      alt="title"
                      width={18}
                      height={18}
                    />
                    <span className="text-white text-sm/[17px] group-data-[collapsible=icon]:hidden">
                      {title}
                    </span>
                    <Image
                      className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180 group-data-[collapsible=icon]:ml-0"
                      src={chevronDown}
                      alt="down-icon"
                      width={18}
                      height={18}
                    />
                  </CollapsibleTrigger>
                </SidebarGroupLabel>
                <CollapsibleContent>
                  {options?.map((opt, index) => (
                    <Link href={`/${opt?.url}`} key={index}>
                      <SidebarMenuButton className="flex px-3 py-[23px] hover:bg-blue-900">
                        <Image
                          className="mr-2"
                          src={opt?.icon}
                          alt={opt?.title}
                          width={18}
                          height={18}
                        />
                        <span className="text-white text-sm/[17px] font-semibold">
                          {opt?.title}
                        </span>
                      </SidebarMenuButton>
                    </Link>
                  ))}
                </CollapsibleContent>
              </SidebarGroup>
            </Collapsible>
          );
        }

        return (
          <div className="bg-[hsl(var(--header))] rounded mt-3">
            {options?.map((opt, index) => (
              <SidebarMenuItem key={index} className="list-none ">
                <SidebarMenuButton className="px-3 py-[23px] hover:bg-blue-900">
                  <Link href={`/${opt?.url}`} className="flex">
                    <Image
                      className="mr-2"
                      src={opt?.icon}
                      alt={opt?.title}
                      width={18}
                      height={18}
                    />
                    <span className="text-white text-sm/[17px] font-semibold">
                      {opt?.title}
                    </span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </div>
        );
      })}
    </>
  );
};

export default NavContent;

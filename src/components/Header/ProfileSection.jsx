import React from 'react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import Image from 'next/image';
import { chevronDown, profile } from '@/assets/svg';
import { PROFILE_ITEMS } from '@/constants';

async function ProfileSection({ t }) {

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center hover:bg-[hsl(var(--header))]">
        <Image src={profile} alt="profile" />
        <Image
          width={18}
          height={18}
          src={chevronDown}
          style={{ color: '#fff' }}
          alt="down"
          className="ml-2 transition-transform transform"
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent className="bg-[hsl(var(--header))] border-none mt-5 shadow-lg">
        {PROFILE_ITEMS.map((item) => {
          return (
            <DropdownMenuItem className="text-white" key={item.value}>
              {t(item?.label)}
            </DropdownMenuItem>
          );
        })}
        {/* <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Billing</DropdownMenuItem>
        <DropdownMenuItem>Team</DropdownMenuItem>
        <DropdownMenuItem>Subscription</DropdownMenuItem> */}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default ProfileSection;
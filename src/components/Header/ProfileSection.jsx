import React from 'react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/dropdown-menu';
import Image from 'next/image';
import { down, profile } from '@/assets/svg';
import { PROFILE_ITEMS } from '@/constants';

function ProfileSection() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center hover:bg-[hsl(var(--header))]">
        <Image src={profile} alt="profile" />
        <Image
          width={18}
          height={18}
          src={down}
          alt="down"
          className="ml-2 transition-transform transform"
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent className="bg-[hsl(var(--header))] border-none mt-5 shadow-lg">
        {PROFILE_ITEMS.map((item) => {
          return (
            <DropdownMenuItem className="text-white" key={item.value}>
              {item?.label}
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
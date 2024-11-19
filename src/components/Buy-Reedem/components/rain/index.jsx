import { chevronDown, coins, usd } from '@/assets/svg';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Image from 'next/image';
import React from 'react';

const Rain = () => {
  return (
    <div className="text-white my-2 w-full">
      <div className="my-2 ">
        <div className="flex justify-between">
          <Label>Rain Amount</Label>

          <span className="text-gray-400 font-semibold text-sm">
            0.1 SC - 100 SC
          </span>
        </div>
        <div className="flex items-center border-2 border-[rgb(var(--lb-blue-400))]  bg-[rgb(var(--lb-blue-400))] rounded-md">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="bg-[rgb(var(--lb-blue-400))]  hover:bg-[rgb(var(--lb-blue-400))]  text-white w-[120px]">
                <Image src={usd} alt="usd" className="h-5 w-5" />
                SC
                <Image src={chevronDown} alt="drop down icon" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-[rgb(var(--lb-blue-400))] p-2 text-white border-none">
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <Image src={usd} alt="usd" className="h-4 w-4" />
                  <span>SC</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Image src={coins} alt="coins" className="h-4 w-4" />
                  <span>GC</span>
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <Input
            type="text"
            placeholder="1"
            className="text-white text-end rounded-md border-none bg-[rgb(var(--lb-blue-900))] p-5"
          />
        </div>
      </div>
      <div className="my-2 ">
        <div className="flex justify-between">
          <Label>Player Number</Label>

          <span className="text-gray-400 font-semibold text-sm">5-30</span>
        </div>
        <div className="flex items-center border-2 border-[rgb(var(--lb-blue-400))]  bg-[rgb(var(--lb-blue-400))] rounded-md">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="bg-[rgb(var(--lb-blue-400))]  hover:bg-[rgb(var(--lb-blue-400))] text-white w-[120px]">
                All
                <Image src={chevronDown} alt="drop down icon" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-[rgb(var(--lb-blue-400))] p-2 text-white border-none">
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <span>All</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span>VIP ONLY</span>
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <Input
            type="text"
            placeholder="10"
            className="text-white text-end rounded-md border-none bg-[rgb(var(--lb-blue-900))] p-5"
          />
        </div>
      </div>

      <div className="my-2 flex-col">
        <Label>Message</Label>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="relative">
              <Input
                type="text"
                placeholder="Good luck everyone!"
                className="text-white bg-[rgb(var(--lb-blue-900))] border-2 border-[rgb(var(--lb-blue-400))] rounded-md p-5"
              />
              <Image
                src={chevronDown}
                alt="drop down icon"
                className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5"
              />
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="bg-[rgb(var(--lb-blue-400))] p-2 text-white border-none">
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <span>Good luck everyone!</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <span>This site is amazing</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <span>Love you so much</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <span>What a day of luck</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <span>Winner winner bird dinner</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <Button className="w-full bg-green-400 hover:bg-green-300 p-5 font-bold text-black my-2">
        Pour Rain
      </Button>
    </div>
  );
};

export default Rain;

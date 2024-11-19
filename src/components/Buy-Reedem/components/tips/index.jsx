import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import React from 'react';
import { chevronDown, coins, usd } from '@/assets/svg';
import Image from 'next/image';
import { Form } from '@/components/ui/form';

const Tips = () => {
  return (
    <div className="text-white w-full">
      <div className="flex justify-center my-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              // onClick={handleClick}
              className="bg-[rgb(var(--lb-blue-900))]  hover:bg-[rgb(var(--lb-blue-400))]  text-white w-[120px]"
            >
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
      </div>
      <Form>
        <div className="my-2">
          <Label className='font-bold'>UserName</Label>
          <Input
            type="text"
            placeholder='User Name'
            className="text-white rounded-md border-[rgb(var(--lb-blue-400))] border-2 bg-[rgb(var(--lb-blue-900))] p-5"
          />
        </div>
        <div className="my-2">
          <Label className='font-bold'>Tip Amount</Label>
          <Input
            type="text"
            placeholder='Tip Amount'
            className="text-white rounded-md border-[rgb(var(--lb-blue-400))] border-2 bg-[rgb(var(--lb-blue-900))] p-5"
          />
        </div>
        <div className="my-2">
          <Checkbox className="text-white" />{' '}
          <span>Make tip public (will appear on global chat)</span>
        </div>
        <Button className="w-full bg-green-400 p-5 hover:bg-green-300 cursor-pointer text-black">
          Send GC
        </Button>
      </Form>
      <p className='text-md text-gray-400 text-center mt-2'>Your remaining balance must be greater or equal to 20 SC</p>
    </div>
  );
};

export default Tips;

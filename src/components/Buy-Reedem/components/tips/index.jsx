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
import { chevronDown } from '@/assets/svg';
import Image from 'next/image';
import { Form } from '@/components/ui/form';
import useTip from '../../hooks/useTip';

const Tips = () => {
  const { currency, handleSelect, tipCurrencyList, checked, setChecked } = useTip();

  return (
    <div className="text-white w-full">
      <div className="flex justify-center my-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button className="bg-[rgb(var(--lb-blue-900))]  hover:bg-[rgb(var(--lb-blue-400))]  text-white w-[120px]">
              <Image
                src={currency.icon}
                alt={currency.name}
                className="h-5 w-5"
              />
              {currency?.name}
              <Image src={chevronDown} alt="drop down icon" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="bg-[rgb(var(--lb-blue-400))] p-2 text-white border-none">
            <DropdownMenuGroup>
              {tipCurrencyList.map((item) => (
                <DropdownMenuItem
                  key={item.id}
                  onClick={() => handleSelect(item)}
                >
                  <Image src={item.icon} alt={item.name} className="h-4 w-4" />
                  <span>{item.name}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <Form>
        <div className="my-2">
          <Label className="font-bold">UserName</Label>
          <Input
            type="text"
            placeholder="User Name"
            className="text-white rounded-md border-[rgb(var(--lb-blue-400))] border-2 bg-[rgb(var(--lb-blue-900))] p-5"
          />
        </div>
        <div className="my-2">
          <Label className="font-bold">Tip Amount</Label>
          <div className="relative">
            <Input
              type="text"
              placeholder="Tip Amount"
              className="text-white rounded-md bg-[rgb(var(--lb-blue-900))] p-5 border-2 border-[rgb(var(--lb-blue-400))]"
            />
            <Image
              src={currency?.icon}
              alt={currency?.name}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5"
            />
          </div>
        </div>

        <div className="my-5 flex items-center">
          <Checkbox
            id="terms"
            checked={checked}
            onCheckedChange={(value) => setChecked(value)}
          />
          <span className={checked ? 'text-green-400' : ''}>
            Make tip public (will appear on global chat)
          </span>
        </div>
        <Button className="w-full bg-green-400 p-5 hover:bg-green-300 cursor-pointer text-black">
          Send {currency.name}
        </Button>
      </Form>
      <p className="text-md text-gray-400 text-center mt-2">
        Your remaining balance must be greater or equal to 20 SC
      </p>
    </div>
  );
};

export default Tips;

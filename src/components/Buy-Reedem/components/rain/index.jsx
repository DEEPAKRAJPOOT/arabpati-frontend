import {
  chevronDown,
  // coins, usd
} from '@/assets/svg';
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
import useRain from '../../hooks/useRain';
import { Msg } from '../../constants';

const Rain = () => {
  const {
    currency,
    message,
    playerType,
    rainCurrencyList,
    setMessage,
    setPlayerType,
    handleSelect,
    t,
  } = useRain();
  return (
    <div className="text-white my-2 w-full">
      <div className="my-2 ">
        <div className="flex justify-between">
          <Label> {t('rainAmount')} </Label>

          <span className="text-gray-400 font-semibold text-sm">
            {currency.range}
          </span>
        </div>
        <div className="flex items-center border-2 border-[rgb(var(--lb-blue-400))]  bg-[rgb(var(--lb-blue-400))] rounded-md">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="bg-[rgb(var(--lb-blue-400))]  hover:bg-[rgb(var(--lb-blue-400))]  text-white w-[120px]">
                <Image src={currency?.icon} alt="usd" className="h-5 w-5" />
                {currency?.name}
                <Image src={chevronDown} alt="drop down icon" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-[rgb(var(--lb-blue-400))] p-2 text-white border-none">
              <DropdownMenuGroup>
                {rainCurrencyList.map((item) => (
                  <DropdownMenuItem
                    key={item.id}
                    onClick={() => handleSelect(item)}
                  >
                    <Image
                      src={item.icon}
                      alt={item.name}
                      className="h-4 w-4"
                    />
                    <span>{item.name}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <Input
            type="text"
            placeholder={currency.placeholder}
            className="text-white text-end rounded-md border-none bg-[rgb(var(--lb-blue-900))] p-5"
          />
        </div>
      </div>
      <div className="my-2 ">
        <div className="flex justify-between">
          <Label> {t('playerNumber')} </Label>

          <span className="text-gray-400 font-semibold text-sm">
            {playerType === 'All' ? '5-50' : '5-10'}
          </span>
        </div>
        <div className="flex items-center border-2 border-[rgb(var(--lb-blue-400))]  bg-[rgb(var(--lb-blue-400))] rounded-md">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="bg-[rgb(var(--lb-blue-400))]  hover:bg-[rgb(var(--lb-blue-400))] text-white w-[120px]">
                {playerType}
                <Image src={chevronDown} alt="drop down icon" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-[rgb(var(--lb-blue-400))] p-2 text-white border-none">
              <DropdownMenuGroup>
                <DropdownMenuItem onClick={() => setPlayerType('All')}>
                  <span> {t('all')} </span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setPlayerType('VIP ONLY')}>
                  <span> {t('vipOnly')}</span>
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
        <Label> {t('message')}</Label>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="relative">
              <Input
                type="text"
                placeholder={message?.msg}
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
              {Msg.map((msg) => (
                <DropdownMenuItem key={msg.id} onClick={() => setMessage(msg)}>
                  <span>{msg.msg}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <Button className="w-full bg-green-400 hover:bg-green-300 p-5 font-bold text-black my-2">
      {t('pourRain')}
      </Button>
    </div>
  );
};

export default Rain;

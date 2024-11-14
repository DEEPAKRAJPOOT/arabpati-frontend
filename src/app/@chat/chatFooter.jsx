import { setting } from '@/assets/svg';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import React from 'react';

const ChatFooter = () => {
  return (
    <div className="p-2 ">
      <input
        type="text"
        className="w-full p-1.5 bg-[hsl(var(--background))] rounded-lg text-white placeholder-gray-400 outline-none hover:outline-1 hover:outline-green-400"
        placeholder="Type your message..."
      />
      <div className="flex justify-between mt-3">
        <div className="flex items-center gap-2">
          <span className="bg-green-400 p-1 rounded-full"></span>
          <span className="text-sm text-white">Online:1000</span>
        </div>
        <div className="inline-flex gap-3 items-center">
          <span className="text-sm text-white">0</span>
          <Button className="bg-blue-950 hover:bg-blue-800 w-[48px] h-[35px] leading-[42px] cursor-pointer text-center text-black rounded-[6px]">
            <Image src={setting} alt="settings" />
          </Button>
          <Button className="bg-green-400 hover:bg-green-300 w-[60px] h-[35px] leading-[42px] cursor-pointer text-center text-black rounded-[6px]">
            Send
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatFooter;

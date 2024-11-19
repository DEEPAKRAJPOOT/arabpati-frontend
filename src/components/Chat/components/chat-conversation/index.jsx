import { verified } from '@/assets/svg';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import React from 'react';
import { chatData } from '../../constants';

const ChatConversation = () => {
  return (
    <div className="flex-1 overflow-y-auto space-y-2 p-3">
      {chatData?.map((chat) => {
        const {
          id,
          level = 1,
          username,
          time,
          avatar,
          isBot = false,
          isVerified = false,
          isVip = false,
          vipLevel = 1,
          mentionedUser,
          message,
        } = chat;
        return (
          <div key={id} className="flex gap-4">
            <div className="relative">
              <Button className="bg-transparent shadow-none p-0 h-auto hover:bg-transparent">
                <Avatar className="w-11 h-11">
                  <AvatarImage src={avatar.src} alt={username} />
                  <AvatarFallback>{username}</AvatarFallback>
                </Avatar>

                <Badge
                  variant="outline"
                  className={
                    'text-white font-thin border-none shadow-xl bg-[hsl(var(--header))] rounded-full absolute top-9'
                  }
                >
                  {`Lv${level}`}
                </Badge>
                {isVip && (
                  <div className="hexagon absolute top-5 right-0 left-7	">
                    <span>{`V${vipLevel}`}</span>
                  </div>
                )}
              </Button>
            </div>
            <div>
              <div className="flex gap-2 items-center">
                {isVerified && !isBot && (
                  <Image width={20} height={20} src={verified} alt="chat" />
                )}
                {isBot && (
                  <span className="bg-green-600 text-white text-xs rounded-lg uppercase px-2">
                    bot
                  </span>
                )}
                <Button className="bg-transparent shadow-none text-[hsl(var(--chat-user-text))] text-sm font-semibold p-0 h-auto hover:bg-transparent">
                  {username}
                </Button>
                <span className="text-[hsl(var(--chat-user-text))] text-sm font-thin">
                  {time}
                </span>
              </div>
              <div className="bg-[hsl(var(--header))] rounded-r-lg rounded-bl-lg mt-2.5 p-2">
                <p className="text-white text-sm">
                  {mentionedUser && (
                    <>
                      <Button className="bg-transparent shadow-none text-blue-400 font-normal p-0 h-auto hover:bg-transparent">
                        {`@${mentionedUser}`}
                      </Button>

                      <span className="mr-1">:</span>
                    </>
                  )}{' '}
                  {message}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ChatConversation;

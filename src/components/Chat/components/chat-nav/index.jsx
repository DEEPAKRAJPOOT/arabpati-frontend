'use client';
import Image from 'next/image';
import React from 'react';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
// import { Button } from '@/components/ui/button';
import { closeIconWhite, enFlag } from '@/assets/svg';
import { chatNavBtnData } from '../../constants';
import { useStateContext } from '@/store';
import { useIsMobile } from '@/hooks/use-mobile';

const ChatNav = () => {
  const { state, dispatch } = useStateContext();
  const isMobile = useIsMobile();
  return (
    <div className="flex justify-between">
      <div className="flex gap-4 items-center">
        <Image width={20} height={20} src={enFlag} alt="enFlag" />
        <span className="text-white text-sm">EN</span>
      </div>
      <div className="flex gap-2">
        {chatNavBtnData?.map(
          ({ id, icon, tooltip, newNotification = false, value }) => (
            <Tooltip key={id}>
              <TooltipTrigger className="hover:bg-transparent">
                <div className="relative bg-transparent shadow-none text-white p-2 hover:bg-transparent">
                  {
                    <>
                      <Image width={20} height={20} src={icon} alt={tooltip} />
                      {newNotification && (
                        <span className="bg-red-400 p-1 rounded-full absolute top-0 right-1"></span>
                      )}
                      {value && (
                        <span className="text-xs bg-red-400 px-1.5 rounded-full absolute top-0 right-0">
                          {value}
                        </span>
                      )}
                    </>
                  }
                </div>
              </TooltipTrigger>
              <TooltipContent sideOffset={8}>{tooltip}</TooltipContent>
            </Tooltip>
          )
        )}
        {isMobile && (
          <Tooltip>
            <TooltipTrigger className="hover:bg-transparent">
              <div
                className="relative bg-transparent shadow-none text-white p-2 hover:bg-transparent"
                onClick={() =>
                  dispatch({
                    type: 'SET_RIGHT_PANEL',
                    payload: !state.rightPanel,
                  })
                }
              >
                {
                  <>
                    <Image
                      width={20}
                      height={20}
                      src={closeIconWhite}
                      alt="close-icon"
                    />
                  </>
                }
              </div>
            </TooltipTrigger>
            <TooltipContent sideOffset={8}>Close</TooltipContent>
          </Tooltip>
        )}
      </div>
    </div>
  );
};

export default ChatNav;

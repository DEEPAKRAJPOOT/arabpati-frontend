import { cross } from '@/assets/svg';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import Image from 'next/image';
import React from 'react';

const Notice = ({ isOpen, handleClick }) => {
  return (
    <Dialog open={isOpen} onOpenChange={handleClick}>
      <DialogContent className="max-w-lg  mx-auto mb-6 rounded-lg shadow-lg border-none">
        <DialogHeader className="flex flex-row justify-between">
          <div className="flex justify-center items-center space-x-2">
            <DialogTitle className="text-white text-[18px]">
              Happy Halloween!
            </DialogTitle>
          </div>

          <Image
            src={cross}
            alt="close icon"
            onClick={handleClick}
            className="invert hover:bg-gray-500 rounded-xl "
          />
        </DialogHeader>
        <div
          style={{
            maxHeight: '24rem',
            overflowY: 'auto',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          <div className="text-[rgb(var(--lb-blue-200))] space-y-5 mt-3">
            <h1 className="text-[rgb(var(--lb-blue-200))]">Dear Arabpati Players,</h1>
            <ol>
              <h2>
                Happy Thanksgiving from all of us at LuckyBird! The following
                amazing activities are ongoing:
              </h2>

              <li>
                1. The prize pool for hour contest ,GC & SC daily contest x 2{' '}
              </li>
              <li> 2. VIP rakeback rate x 1.5, up to 65% </li>
              <li> 3. Faucet amount x 1.5 </li>
              <li>4. System hourly coin drops x 2</li>
            </ol>
            <h2>
              Please check your email to collect weekly bonuses! (multi-account
              users won't receive)
            </h2>
            <h2> Valid time:2024.11.26 - 2024.12.3</h2>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default Notice;

import { cross, storeIcon } from '@/assets/svg';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import Image from 'next/image';
import React, { useState } from 'react';
import Tab from './tab';

const TAB_LABEL_MAPPING = {
  buy: 'Buy Transaction',
  redeem: 'Redeem Transaction',
  rain: 'Rain Transaction',
  tips: 'Tips Transaction',
};
const BuyReedem = ({ isOpen, handleClick, buttonType }) => {
  const [currentTab, setCurrentTab] = useState(buttonType || 'buy');
  const tabLabel = TAB_LABEL_MAPPING?.[currentTab];
  return (
    <Dialog open={isOpen} onOpenChange={handleClick} className="">
      <DialogContent className="max-w-lg  mx-auto mb-6 rounded-lg shadow-lg border-none">
        <DialogHeader className="flex flex-row justify-between">
          <div className="flex justify-center items-center space-x-2">
            <Image src={storeIcon} alt="sotre image" />
            <DialogTitle className="text-white">Store</DialogTitle>
          </div>
          <div className="flex">
            <p className="text-green-400 mr-3 font-semibold underline text-sm"><a href="#">{tabLabel}</a></p>
            <Image
              src={cross}
              alt="close icon"
              onClick={handleClick}
              className="invert hover:bg-gray-500 rounded-xl"
            />
          </div>
        </DialogHeader>
        <div style={{
          maxHeight: '24rem',
          overflowY: 'auto',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}>
          <Tab buttonType={buttonType} onTabChange={setCurrentTab} />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BuyReedem;
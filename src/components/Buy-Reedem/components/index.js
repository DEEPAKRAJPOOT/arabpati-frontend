import { cross, storeIcon } from '@/assets/svg';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import Image from 'next/image';
import React from 'react';
import Tab from './tab';

const BuyReedem = ({ isOpen, handleClick, buttonType}) => {
  return (
    <Dialog open={isOpen} onOpenChange={handleClick} className="">
      <DialogContent className="w-full max-w-lg  mx-auto mb-6 rounded-lg shadow-lg border-none">
        <DialogHeader className="flex flex-row justify-between mx-3">
          <div className="flex justify-center items-center space-x-4">
            <Image src={storeIcon} alt="sotre image" />
            <DialogTitle className="text-white">Store</DialogTitle>
          </div>
          <p className="text-green-400"><a href="#">Buy Transaction</a></p>
          <button onClick={handleClick} className="">
            <Image
              src={cross}
              alt="close icon"
              style={{ filter: 'invert(1)' }}
            />
          </button>
        </DialogHeader>
        <div style={{
          maxHeight: '24rem',
          overflowY: 'auto',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}>
          <Tab buttonType={buttonType} />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BuyReedem;
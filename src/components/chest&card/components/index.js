'use client';
import { chestAndCard, cross } from '@/assets/svg';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import Image from 'next/image';
import React from 'react';
import useChestAndCard from '../hook/useChestAndCard';
import Tabs from '@/common/components/custom-tab';
import { options } from '../constant';
import Chest from './chest';
import Card from './card';

const COMPONENT_MAPPING = {
  'chest': Chest,
  'card': Card,

};
const ChestAndCard = () => {
  const { handleClose = () => { }, isOpen, active, setActive } = useChestAndCard();
  const Components = COMPONENT_MAPPING?.[active];
  return (
    <Dialog open={isOpen} onOpenChange={handleClose} className="border-none">
      <DialogContent className="max-w-lg  mx-auto mb-6 rounded-lg shadow-lg border-none">
        <DialogHeader className="flex flex-row justify-between">
          <div className="flex justify-center items-center space-x-2">
            <Image src={chestAndCard} alt="sotre image" />
            <DialogTitle className="text-white">Cards</DialogTitle>
          </div>
          <div className="flex">

            <Image
              src={cross}
              alt="close icon"
              onClick={handleClose}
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
          <div className="flex justify-center items-center flex-col w-full">
            <Tabs options={options} setActive={setActive} active={active} />
          </div>
          <Components/>
        </div>

      </DialogContent>
    </Dialog>
  );
};

export default ChestAndCard;
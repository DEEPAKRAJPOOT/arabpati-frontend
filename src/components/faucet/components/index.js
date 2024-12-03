'use client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import React from 'react';
import useFaucet from '../hook/useFaucet';
import { cross, faucetIcon, refresh } from '@/assets/svg';
import Image from 'next/image';
import CoinToggler from '@/components/Header/components/CoinToggler';
import { Input } from '@/components/ui/input';

const Faucet = ({ isOpen, handleClick }) => {
  const { t } = useFaucet();
  return (
    <Dialog open={isOpen} onOpenChange={handleClick} className="border-none">
      <DialogContent className="max-w-lg  mx-auto mb-6 rounded-lg bg-[hsl(var(--main-background))] shadow-lg border-none">
        <DialogHeader className="flex flex-row justify-between">
          <div className="flex justify-center items-center space-x-2">
            <Image src={faucetIcon} alt="sotre image" />
            <DialogTitle className="text-white">{t('faucet')}</DialogTitle>
          </div>
          <div className="flex">
            <Image
              src={cross}
              alt="close icon"
              onClick={handleClick}
              className="invert hover:bg-gray-500 rounded-xl"
            />
          </div>
        </DialogHeader>
        <div className="max-w-[304] mx-auto">
          <CoinToggler isPopupRequired={false} />
        </div>
        <p className="text-[rgb(var(--lb-blue-200))] text-center">
          Balance must be 0 to claim faucet
        </p>
        <div className="mx-auto flex max-w-[304] gap-1 ">
          <Input
            type="text"
            placeholder="Enter Captcha"
            className="text-white rounded-md border-[rgb(var(--lb-blue-400))] border-2 bg-[rgb(var(--lb-blue-900))] p-4"
          />
          <span className="text-white font-semibold bg-gray-800 px-4 py-1 rounded-md">
            AB6BH5
          </span>
          <Image src={refresh} alt="refresh" />
        </div>
        <iframe
          src="https://www.google.com/recaptcha/api2/anchor?ar=1&k=6Ld5mt8gAAAAAGW1HrA1JkE4vrsr7yT1yqAXJCmw&co=aHR0cHM6Ly9sdWNreWJpcmQuaW86NDQz&hl=en&v=pPK749sccDmVW_9DSeTMVvh2&theme=dark&size=normal&cb=llhhap9rx197"
          width="304"
          height="78"
          scrolling="no"
          className="mx-auto"
        ></iframe>
        <button className="max-w-[304] w-full p-3 mx-auto rounded-md bg-green-400 font-semibold">
          Claim
        </button>
        <p className="text-[rgb(var(--lb-blue-200))] text-center">
          Multi-accounts using the faucet will be frozen
        </p>
      </DialogContent>
    </Dialog>
  );
};

export default Faucet;

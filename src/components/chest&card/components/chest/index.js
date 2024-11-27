import { chest } from '@/assets/png';
import Image from 'next/image';
import React from 'react';

const Chest = () => {
  return (
    <div>
      <div className="flex justify-between text-white my-4">
        <p>History</p>
        <div>
          share
        </div>
      </div>
      <div className="flex flex-col justify-center items-center">
        <Image src={chest} alt="chest" width={200} height={144} />
        <p className="text-white font-semibold text-sm p-2">
          The treasure chest you have: 23
        </p>
      </div>
      <div className="flex justify-between px-1 gap-2">
        <button className="text-sm max-w-[216] max-h-[75] flex flex-col  px-5 py-3 rounded-md justify-center items-center w-full font-bold bg-green-400 hover:bg-green-400">
          <span>Single Open</span>
          <span>400 GC</span>
          <span>1000 GC</span>

        </button>
        <button className="text-sm text-white max-w-[216] max-h-[75] flex flex-col  px-5 py-3 rounded-md justify-center items-center w-full font-bold bg-[rgb(var(--lb-blue-500))] hover:bg-[rgb(var(--lb-blue-500))] border-none ">
          <span>All Open</span>
          <span>9200 GC</span>

        </button>



      </div>
      <div className="border border-dotted border-white rounded-lg p-6 mt-2 text-[rgb(var(--lb-blue-200))]  text-xs shadow-lg">
        <h2 className="text-base font-bold mb-2">Game Rule:</h2>
        <ol className="list-decimal ml-4 space-y-2">
          <li>
            <p className="font-semibold">What's in the treasure chest</p>
            <p className="ml-4">Different amount of SC, GC, Chest, Letter Cards (Share Bonus Pool after Spell), Maybe NFT in future</p>
          </li>
          <li>
            <p className="font-semibold">Requirements to open the treasure chest</p>
            <ul className="list-disc ml-8 space-y-1">
              <li>Email already set</li>
              <li>Level 4 or higher (Buy gold coins and wager, easy to reach)</li>
            </ul>
          </li>
          <li>
            <p className="font-semibold">How to get the treasure chest</p>
            <ul className="list-disc ml-8 space-y-1">
              <li>Daily login, regular users can get 2, VIP 3</li>
              <li>Spend $10 on the store, get 1 treasure chest</li>
              <li>Be active in the chat room</li>
              <li>Share to get 1 every day</li>
            </ul>
          </li>
          <li>
            <p className="font-semibold">Expiration time of treasure chest</p>
            <p className="ml-4">The treasure chest is valid for 2 weeks, please open it in time to avoid expiration and cannot be used.</p>
          </li>
          <li>
            <p className="font-semibold">Maximum number of valid treasure chests limit</p>
            <p className="ml-4">You can have up to 50 treasure chests at the same time, so please open them in time!</p>
          </li>
        </ol>
      </div>

    </div>
  );
};

export default Chest;
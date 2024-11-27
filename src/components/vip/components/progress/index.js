import { vipChest } from '@/assets/png';
import { calendar, circlePercent, coin, gift, handsCoins } from '@/assets/svg';
import Image from 'next/image';
import React from 'react';

const Progress = () => {
    return (
        <div className="text-white p-4 rounded-lg w-full">
            <div className="bg-[rgb(var(--lb-purple-600))] px-3 rounded-lg mb-2">
                <div className="flex justify-between items-center mb-2 ">
                    <span className="font-medium">Level 0</span>
                    <Image src={vipChest} alt="vipchest" width={23} height={25} />
                </div>
                <div className="w-full">
                    <div className="h-3 b  bg-[rgb(var(--lb-blue-200))] rounded-full"> <div
                        className="bg-blue-500 h-3 rounded-full transition-all"
                        style={{ width: `${23}%` }}
                    ></div></div>
                    <div className="text-sm text-right mb-4">0.00%</div>
                </div>
            </div>

            <h6 className="font-semibold mb-2">VIP Club - Exclusive Player Benefits</h6>
            <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3 rounded-lg  flex items-center gap-1 text-sm bg-[rgb(var(--lb-blue-300))]">
                    <Image src={gift} alt="gift icon" />
                    <p>VIP Login bonus</p>
                </div>
                <div className="p-3 rounded-lg flex items-center gap-1 text-sm bg-[rgb(var(--lb-blue-300))]">
                    <Image src={coin} alt="coin icon" />
                    <p>Daily Bonus for VIP5+</p>
                </div>
                <div className="p-3 rounded-lg flex items-center gap-1 text-sm bg-[rgb(var(--lb-blue-300))]">
                    <Image src={calendar} alt="calander" />
                    <p>Weekly Bonus</p>
                </div>
                <div className="p-3 rounded-lg flex items-center gap-1 text-sm bg-[rgb(var(--lb-blue-300))]">
                    <Image src={calendar} alt="calendar" />
                    <p>Monthly bonus for VIP7+</p>
                </div>
                <div className="p-3 rounded-lg flex items-center gap-1 text-sm bg-[rgb(var(--lb-blue-300))]">
                    <Image src={handsCoins} alt="hands coins" />
                    <p>CASHBACK</p>
                </div>
                <div className="p-3 rounded-lg flex items-center gap-1 text-sm bg-[rgb(var(--lb-blue-300))]">
                    <Image src={circlePercent} alt="circle percent" />
                    <p>Rakeback Up to 25%</p>
                </div>
            </div>
        </div>
    );
};

export default Progress;
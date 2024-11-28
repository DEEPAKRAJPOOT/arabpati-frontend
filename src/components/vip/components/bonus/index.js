import React from 'react';
import { bonusData } from '../../constants';

const Bonus = () => {
    return (

        <div className="p-6 rounded-lg">
            <div className="flex justify-between text-gray-400 font-semibold pb-4">
                <span>Title</span>
                <span>Operation</span>
            </div>
            <div className="">
                {bonusData.map((bonus) => (
                    <div
                        key={bonus.id}
                        className="flex justify-between items-center rounded-lg text-sm py-2 text-white transition"
                    >
                        <span>{bonus.title}</span>
                        <button className="px-4 py-1 rounded-lg text-white bg-[rgb(var(--lb-blue-300))]">
                            {bonus.operation}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Bonus;
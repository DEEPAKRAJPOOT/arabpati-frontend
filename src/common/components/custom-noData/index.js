import { noDataFound } from '@/assets/png';
import Image from 'next/image';
import React from 'react';

const CustomNoDataFound = () => {
  return (
    <div className="flex flex-col items-center mt-4 justify-center h-[400px]">
      <Image
        src={noDataFound}
        alt="No data available"
        width={240}
        height={240}
      />
      <p className="text-gray-500 mt-2">No data available</p>
    </div>
  );
};

export default CustomNoDataFound;

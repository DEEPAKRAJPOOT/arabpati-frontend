import { historyNoData } from '@/assets/png';
import Image from 'next/image';
import React from 'react';

const CustomNoDataFound = () => {
  return (
    <div className="flex flex-col items-center mt-4  items-center justify-center h-[400px]">
      <Image
        src={historyNoData}
        alt="No data available"
        width={180}
        height={180}
      />
      <p className="text-gray-500 mt-2">No data available</p>
    </div>
  );
};

export default CustomNoDataFound;

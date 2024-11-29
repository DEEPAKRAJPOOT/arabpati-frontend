
import { notFound } from '@/assets/svg';
import Image from 'next/image';
import React from 'react';

function NotFound({ msg }) {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="w-72 h-72">
        <Image 
          src={notFound} 
          alt="not-found" 
          className="w-full h-full object-contain" 
        />
      </div>
      <p className="text-lg text-gray-700">{msg}</p>
    </div>
  );
}

export default NotFound;

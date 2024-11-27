'use client';
import { useRouter } from 'next/navigation';
import React from 'react';
import Image from 'next/image';
import { logoImage } from '@/assets/png';
function Logo() {
  const { push } = useRouter();
  return (
    <div className="text-white font-bold cursor-pointer" onClick={() => push('/')}>
      <Image style={{ filter: 'drop-shadow(0px 0px 3px black)' }} src={logoImage} alt="company-logo" height={10} width={120} />{' '}
    </div>
  );
}

export default Logo;
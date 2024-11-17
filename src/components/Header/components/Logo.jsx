'use client';
import { useRouter } from 'next/navigation';
import React from 'react';

function Logo() {
  const { push } = useRouter();
  return (
    <div className="text-white font-bold cursor-pointer" onClick={() => push('/')}>Arabpati</div>
  );
}

export default Logo;
'use client';
import React from 'react';
import CmsLink from './cms-link';
// import MediaPromotion from './media-promotion';
// import GlobalPromotion from './global-promotion/inedx';
import Image from 'next/image';
// import { Button } from '@/components/ui/button';
import { installButton, poweredByImg } from '@/assets/svg';
import useFooter from '../hooks/useFooter';

const Footer = () => {
  const { isGamePlay } = useFooter();
  return (
    <>
      {!isGamePlay && <CmsLink />}
      {/* <MediaPromotion /> */}
      {/* <GlobalPromotion /> */}
      {!isGamePlay && (
        <div className="container mx-auto px-4 my-4 text-gray-400 text-sm text-center border-t border-neutral-600">
          <h1 className="text-center font-extrabold text-3xl py-3">Arabpati</h1>
          <p className="p-2">©2024 ArabPati. All Rights Reserved.</p>
          <p className="p-2">
            NO PURCHASE REQUIRED to participate in the Sweepstakes. Sweepstakes
            are VOID WHERE PROHIBITED BY LAW. Please refer to the{' '}
            <span className="text-white hover:underline cursor-pointer">
              terms of service
            </span>
          </p>
          <p className="pt-2">
            Support:{' '}
            <span className="text-white hover:underline cursor-pointer">
              tony@arabpati.io
            </span>{' '}
            | Business:{' '}
            <span className="text-white hover:underline cursor-pointer">
              amy@arabpati.io{' '}
            </span>
          </p>
          <p>(Welcome all kinds of cooperation)</p>
          <p className="pt-2">version: 2.1.1</p>
          <p>Server Time: 2024-11-15 10:47:57</p>
          <div className="flex justify-between mx-2">
            <Image src={poweredByImg} alt="powered by softswiss" />
            <Image
              src={installButton}
              alt="app download button"
              className="cursor-pointer"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;

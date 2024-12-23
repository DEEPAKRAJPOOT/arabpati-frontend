'use client';
import React from 'react';
import CmsLink from './cms-link';
// import MediaPromotion from './media-promotion';
// import GlobalPromotion from './global-promotion/inedx';
// import Image from 'next/image';
// import { Button } from '@/components/ui/button';
// import { installButton, poweredByImg } from '@/assets/svg';
import useFooter from '../hooks/useFooter';

const Footer = () => {
  const { isGamePlay, t } = useFooter();
  return (
    <>
      {!isGamePlay && <CmsLink />}
      {/* <MediaPromotion /> */}
      {/* <GlobalPromotion /> */}
      {!isGamePlay && (
        <div className="container mx-auto px-4 my-4 text-gray-400 text-sm text-center border-t border-neutral-600">
          <h1 className="text-center font-extrabold text-3xl py-3">
            {t('arabpati')}
          </h1>
          <p className="p-2">{t('arabpatiRights')}.</p>
          <p className="p-2">
            {t('sweepstakesNotice')}
            <span className="text-white hover:underline cursor-pointer">
              {t('termsOfService')}
            </span>
          </p>
          {/* this things are not required at that time  */}

          <p className="pt-2">
            {t('support')}:
            <span className="text-white hover:underline cursor-pointer">
              tony@arabpati.io
            </span>{' '}
            | {t('business')}:{' '}
            <span className="text-white hover:underline cursor-pointer">
              amy@arabpati.io{' '}
            </span>
          </p>
          {/* <p>{t('cooperationWelcome')}</p>
          <p className="pt-2">{t('version')}: 2.1.1</p>
          <p>{t('serverTime')}: 2024-11-15 10:47:57</p>
          <div className="flex justify-between mx-2">
            <Image src={poweredByImg} alt="powered by softswiss" />
            <Image
              src={installButton}
              alt="app download button"
              className="cursor-pointer"
            />
          </div> */}
        </div>
      )}
    </>
  );
};

export default Footer;

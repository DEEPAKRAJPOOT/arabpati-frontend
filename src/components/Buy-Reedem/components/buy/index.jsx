import { storeBanner } from '@/assets/png';
import { coins, usd } from '@/assets/svg';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import Image from 'next/image';
import React from 'react';
// import { BuyList } from '../../constants';
import useBuy from '../../hooks/useBuy';
import { isEmpty } from '@/lib/utils';
import CustomNoDataFound from '@/common/components/custom-noData';
import CustomCardSkeleton from '@/common/components/custom-card-skeleton';

const Buy = () => {
  const renderLoading = () => {
    return (
      <>
        <CustomCardSkeleton rows={2} />
      </>
    );
  };
  const { buyPacakageData, buyPacakageLoading, t } = useBuy();
  return (
    <div className="">
      <Image
        src={storeBanner}
        alt="store banner image"
        className="my-4 w-[95%] mx-auto "
      />
      <p className="text-green-300 ml-3">{t('treasureChestOffer')}</p>
      {isEmpty(buyPacakageData) && !buyPacakageLoading ? (
        <CustomNoDataFound />
      ) : buyPacakageLoading ? (
        renderLoading()
      ) : (
        <div className="grid grid-cols-2">
          {buyPacakageData?.map((item) => (
            <Card
              key={item.id}
              className="w-auto max-w-52 m-2 bg-[rgb(var(--lb-blue-900))] text-white border-none"
            >
              <CardHeader className="flex flex-row items-center m-0 p-0 bg-blue-950 rounded-t-lg">
                <Image src={usd} alt="usd image" className="w-5 h-5 m-2" />
                <p className="text-sm">
                  {' '}
                  {`${item.scCoin} ${t('freeSsCash')}`}
                </p>
              </CardHeader>
              <CardContent className="m-0 p-0">
                <Image
                  // src={item.imageUrl}
                  src={coins}
                  alt="glod coin image"
                  // width={200}
                  // height={200}
                  className="my-1 mx-auto h-14 w-14"
                />
                <p className="text-white font-bold text-center text-sm">
                  {item.gcCoin}
                </p>
                <p className="text-white font-bold text-center text-sm">
                  {t('goldCoins')}
                </p>
              </CardContent>
              <CardFooter className="m-0 p-0">
                <Button className="bg-green-300 hover:bg-green-400 w-screen m-3">
                  <span className="text-black font-bold">{`$${item.amount}`}</span>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
      <p className="text-gray-400 text-center">{t('maxPurchasePerDay')}</p>
    </div>
  );
};

export default Buy;

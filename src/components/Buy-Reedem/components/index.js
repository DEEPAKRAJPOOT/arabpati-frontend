import { cross, storeIcon } from '@/assets/svg';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import Image from 'next/image';
import React, { useState } from 'react';
import Tab from './tab';
import Transactions from '@/components/transaction/components';
import { useTranslation } from 'react-i18next';

const TAB_LABEL_MAPPING = {
  buy: 'Buy Transaction',
  redeem: 'Redeem Transaction',
  rains: 'Rain Transaction',
  tips: 'Tips Transaction',
};

const BuyReedem = ({ isOpen, handleClick, buttonType }) => {
  const {t} = useTranslation();
  const [currentTab, setCurrentTab] = useState(buttonType || 'buy');
  const [showTransactions, setShowTransactions] = useState(false);

  const handleShowTransaction = () => {
    setShowTransactions(!showTransactions);
    handleClick();
  };

  const handleNavigate = () => {
    setShowTransactions(true);
  };

  return (
    <>
      {!showTransactions && (
        <Dialog open={isOpen} onOpenChange={handleClick}>
          <DialogContent className="max-w-lg mx-auto mb-6 rounded-lg shadow-lg border-none">
            <DialogHeader className="flex flex-row justify-between max-h-10">
              <div className="flex justify-center items-center space-x-2">
                <Image src={storeIcon} alt="store image" />
                <DialogTitle className="text-white">{t('store')}</DialogTitle>
              </div>
              <div className="flex">
                <p
                  className="text-green-400 mr-3 font-semibold underline text-sm cursor-pointer"
                  onClick={handleNavigate}
                >
                  {TAB_LABEL_MAPPING[currentTab]}
                </p>
                <Image
                  src={cross}
                  alt="close icon"
                  onClick={handleClick}
                  className="invert hover:bg-gray-500 rounded-3xl"
                />
              </div>
            </DialogHeader>
            <div
              style={{
                maxHeight: '25rem',
                overflowY: 'auto',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
              }}
            >
              <Tab
                buttonType={buttonType}
                onTabChange={setCurrentTab}
                handleCloseDialog={handleClick}
              />
            </div>
          </DialogContent>
        </Dialog>
      )}

      {showTransactions && (
        <Transactions
          buttonType={currentTab}
          handleClick={handleShowTransaction}
          isOpen={showTransactions}
        />
      )}
    </>
  );
};

export default BuyReedem;

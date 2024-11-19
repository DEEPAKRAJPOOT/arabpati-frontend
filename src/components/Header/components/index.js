'use client';
import { useState } from 'react';
import { Button } from '../../ui/button';
import useHeader from '../hooks/useHeader';
import CoinToggler from './CoinToggler';
import Logo from './Logo';
import ProfileSection from './ProfileSection';
import BuyReedem from '@/components/Buy-Reedem/components';

export default function Header() {
  const { t, handleClick, isOpen } = useHeader();
  const [clickedButton, setClickedButton] = useState('');
  const handleButtonClick = (buttonType) => {
    setClickedButton(buttonType); // Set the clicked button value ('buy' or 'redeem')
    handleClick(); // Open the modal
  };
  return (
    <header className="flex items-center justify-between bg-[hsl(var(--header))] p-3 shadow-md sticky top-0 z-[9]">
      <Logo />
      <CoinToggler />
      <div className="flex space-x-4">
        <Button className="bg-green-400 w-[67px] h-[42px] leading-[42px] cursor-pointer text-center text-black rounded-[30px]" onClick={() => handleButtonClick('buy')} >
          {t('buy')}
        </Button>
        <Button className="bg-[#24386d] w-[67px] h-[42px] leading-[42px] cursor-pointer text-center rounded-[30px]" onClick={() => handleButtonClick('redeem')}>
          {t('redeem')}
        </Button>
      </div>
      <div>
        <ProfileSection />
      </div>
      {isOpen && <BuyReedem isOpen={isOpen} handleClick={handleClick} buttonType={clickedButton}/>}
    </header>
  );
}

'use client';
import {
  bets,
  chatIcon,
  faucetIcon,
  toggleMenuRight,
  walletIcon,
} from '@/assets/svg';
import useHeader from '@/components/Header/hooks/useHeader';
import DialogComponentsMapping from '@/components/SidebarSection/common/dialog-components';
import { useStateContext } from '@/store';
import Image from 'next/image';

const NavMobile = () => {
  const { state, dispatch } = useStateContext();
  const { t, handleButtonClick, isOpen, handleClick, activeUrl } = useHeader();

  return (
    <div className="flex md:hidden items-center justify-between bg-[hsl(var(--header))] box-border px-[1.3rem] py-2 sticky bottom-0 z-[11]">
      <button
        className="opacity-60 hover:opacity-100 hover:bg-transparent flex flex-col items-center"
        onClick={() =>
          dispatch({ type: 'SET_RIGHT_PANEL', payload: !state.rightPanel })
        }
      >
        <Image src={chatIcon} width={22} height={22} alt="chat-icon" />
        <span className="text-white text-xs font-bold">{t('Chat')}</span>
      </button>
      <button
        onClick={() => {
          handleButtonClick('redeem');
        }}
        className="opacity-60 hover:opacity-100 hover:bg-transparent flex flex-col items-center"
      >
        <Image src={bets} width={22} height={22} alt="bets-icon" />
        <span className="text-white text-xs font-bold">{t('Redeem')}</span>
      </button>
      <button
        onClick={() => {
          handleButtonClick('buy');
        }}
        className="px-5 py-1 rounded-full bg-green-400 flex flex-col items-center"
      >
        <Image src={walletIcon} width={22} height={22} alt="wallet-icon" />
        <span className="text-black text-xs font-bold">{t('Wallet')}</span>
      </button>
      <button
        onClick={() => {
          handleButtonClick('faucet');
        }}
        className="opacity-60 hover:opacity-100 hover:bg-transparent flex flex-col items-center"
      >
        <Image src={faucetIcon} width={22} height={22} alt="faucet-icon" />
        <span className="text-white text-xs font-bold">{t('Faucet')}</span>
      </button>
      <button
        className="opacity-60 hover:opacity-100 hover:bg-transparent flex flex-col items-center"
        onClick={() =>
          dispatch({ type: 'SET_LEFT_PANEL', payload: !state.leftPanel })
        }
      >
        <Image src={toggleMenuRight} width={22} height={22} alt="menu-icon" />
        <span className="text-white text-xs font-bold">{t('Menu')}</span>
      </button>
      <DialogComponentsMapping
        isOpen={isOpen}
        handleClick={handleClick}
        activeUrl={activeUrl}
      />
    </div>
  );
};

export default NavMobile;

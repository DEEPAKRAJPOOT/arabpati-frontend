'use client';
import { doubleRight } from '@/assets/svg';
import Banner from '@/components/banner';
import Footer from '@/components/footer/components';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useStateContext } from '@/store';
import Image from 'next/image';

export default function Page() {
  const { state, dispatch } = useStateContext();

  return (
    <>
      <Banner />
      <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-cardPurple p-4 rounded-lg text-center text-white shadow-lg hover:bg-purple-700">
          Dice
        </div>
        <div className="bg-cardPurple p-4 rounded-lg text-center text-white shadow-lg hover:bg-purple-700">
          Limbo
        </div>
        <div className="bg-cardPurple p-4 rounded-lg text-center text-white shadow-lg hover:bg-purple-700">
          Crash
        </div>
        <div className="bg-cardPurple p-4 rounded-lg text-center text-white shadow-lg hover:bg-purple-700">
          Plinko
        </div>
        <div className="bg-cardPurple p-4 rounded-lg text-center text-white shadow-lg hover:bg-purple-700">
          Tower
        </div>
        <div className="bg-cardPurple p-4 rounded-lg text-center text-white shadow-lg hover:bg-purple-700">
          Keno
        </div>
        <div className="bg-cardPurple p-4 rounded-lg text-center text-white shadow-lg hover:bg-purple-700">
          Mines
        </div>
        <div className="bg-cardPurple p-4 rounded-lg text-center text-white shadow-lg hover:bg-purple-700">
          Roulette
        </div>
      </div>
      <div className="relative">
        <SidebarTrigger className="-ml-1 button-floating" side="right"
          onClick={() => dispatch({ type: 'SET_RIGHT_PANEL', payload: !state.rightPanel })}
          icon={<Image src={doubleRight} alt="logo" />}
        />
      </div>
      <Footer/>
    </>

  );
}

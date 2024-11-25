'use client';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useStateContext } from '@/store';
import Image from 'next/image';
import { doubleLeft } from '@/assets/svg';
function FloatElements() {
  const { state, dispatch } = useStateContext();

  return (
    <div className="relative hidden md:block">
      <SidebarTrigger
        className={`-ml-1 button-floating ${!state.rightPanel ? 'right-[25%]' : 'right-[4rem]'}`}
        side="right"
        onClick={() =>
          dispatch({ type: 'SET_RIGHT_PANEL', payload: !state.rightPanel })
        }
        icon={
          <Image
            src={doubleLeft}
            className={state.rightPanel ? 'rotate-180' : ''}
            alt="logo"
          />
        }
      />
    </div>
  );
}

export default FloatElements;

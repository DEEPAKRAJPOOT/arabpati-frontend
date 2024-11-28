'use client';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useStateContext } from '@/store';
import Image from 'next/image';
import { doubleRight } from '@/assets/svg';
function FloatElements() {
  const { state, dispatch } = useStateContext();

  return (
    <div className="relative hidden md:block">
      <SidebarTrigger
        className={`-ml-1 button-floating ${!state.rightPanel ? 'right-[25%]' : 'right-[2rem]'}`}
        side="right"
        onClick={() =>
          dispatch({ type: 'SET_RIGHT_PANEL', payload: !state.rightPanel })
        }
        icon={
          <Image
            src={doubleRight}
            className={state.rightPanel ? 'rotate-180' : ''}
            alt="logo"
          />
        }
      />
    </div>
  );
}

export default FloatElements;

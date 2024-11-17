'use client';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useStateContext } from '@/store';
import Image from 'next/image';
import { doubleRight } from '@/assets/svg';
function FloatElements() {
  const { state, dispatch } = useStateContext();

  return (
    <div className="relative">
      <SidebarTrigger className="-ml-1 button-floating" side="right"
        onClick={() => dispatch({ type: 'SET_RIGHT_PANEL', payload: !state.rightPanel })}
        icon={<Image src={doubleRight} alt="logo" />}
      />
    </div>
  );
}

export default FloatElements;

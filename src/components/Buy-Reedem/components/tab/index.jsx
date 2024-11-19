import Tabs from '@/common/components/custom-tab';
import React, { useEffect, useState } from 'react';
import { options } from '../../constants';
import Buy from '../buy';
import Rain from '../rain';
import Tips from '../tips';
import Redeem from '../redeem';

const Tab = ({ buttonType }) => {
  const [active, setActive] = useState('buy');
  console.log('buttonType',buttonType);
  
  useEffect(() => {
    if (buttonType) {
      setActive(buttonType);
    }
  }, [buttonType]);
  return (
    <div className="flex justify-center items-center flex-col w-full">
      <Tabs options={options} active={active} setActive={setActive} />

      {active === 'buy' && <Buy />}
      {active === 'redeem' && <Redeem />}
      {active === 'rain' && <Rain />}
      {active === 'tips' && <Tips />}
    </div>
  );
};

export default Tab;

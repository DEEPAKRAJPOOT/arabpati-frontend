import Tabs from '@/common/components/custom-tab';
import React, { useEffect, useState } from 'react';
import { options } from '../../constants';
import Buy from '../buy';
import Rain from '../rain';
import Tips from '../tips';
import Redeem from '../redeem';

const COMPONENT_MAPPING = {
  buy: Buy,
  redeem: Redeem,
  rains: Rain,
  tips: Tips,
};

const Tab = ({ buttonType, onTabChange, handleCloseDialog }) => {
  const [active, setActive] = useState('buy');
  const Components = COMPONENT_MAPPING?.[active];
  useEffect(() => {
    if (buttonType) {
      setActive(buttonType);
    }
  }, [buttonType]);

  useEffect(() => {
    if (onTabChange) {
      onTabChange(active);
    }
  }, [active, onTabChange]);
  return (
    <div className="flex justify-center items-center flex-col w-full">
      <Tabs options={options} active={active} setActive={setActive} />
      {Components ? <Components handleCloseDialog={handleCloseDialog} /> : null}
      {/* {active === 'buy' && <Buy />}
      {active === 'redeem' && <Redeem />}
      {active === 'rain' && <Rain />}
      {active === 'tips' && <Tips />} */}
    </div>
  );
};

export default Tab;

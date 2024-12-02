import Tabs from '@/common/components/custom-tab';
import React, { useState } from 'react';
import { options } from '../../constants';
import Buy from '../buy';
import Redeem from '../redeem';
import Rains from '../rains';
import Tips from '../tips';
import Vault from '../vault';
import Rakeback from '../rakeback';
import Bonuses from '../bonuses';
import Reload from '../reload';
import Others from '../others';

const COMPONENT_MAPPING = {
  buy: Buy,
  redeem: Redeem,
  rains: Rains,
  tips: Tips,
  vault: Vault,
  rakeback: Rakeback,
  bonuses: Bonuses,
  reload: Reload,
  others: Others,
};

const Tab = ({ buttonType }) => {
  const [active, setActive] = useState(buttonType || 'buy');
  const Components = COMPONENT_MAPPING?.[active];

  return (
    <div className="flex justify-center items-center flex-col w-full">
      <Tabs options={options} active={active} setActive={setActive} />
      {Components ? <Components /> : null}
    </div>
  );
};

export default Tab;

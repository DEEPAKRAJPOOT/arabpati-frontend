import Tabs from '@/common/components/custom-tab';
import React, { useEffect, useState } from 'react';
import { options } from '../../constants';
import Buy from '../buy';
import Redeem from '../redeem';
import Rains from '../rains';
import Tips from '../tips';
// import Vault from '../vault';
// import Rakeback from '../rakeback';
// import Bonuses from '../bonuses';
// import Reload from '../reload';
// import Others from '../others';
import Casino from '../Casino';
import useTransactionColList from '../../hooks/useTransactionColList';

const COMPONENT_MAPPING = {
  buy: Buy,
  redeem: Redeem,
  rains: Rains,
  tips: Tips,
  // vault: Vault,
  // rakeback: Rakeback,
  // bonuses: Bonuses,
  // reload: Reload,
  casino: Casino,
  // others: Others,
};

const Tab = ({ buttonType }) => {
  const {
    loading,
    casinoData,
    data,
    getTransactionData,
    getCasinoTransactionData,
  } = useTransactionColList();
  const [active, setActive] = useState(buttonType || 'buy');
  useEffect(() => {
    switch (active) {
      case 'buy':
        getTransactionData({ purpose: 'purchase' });
        break;
      case 'redeem':
        getTransactionData({ purpose: 'redeem' });
        break;
      // case 'rains':
      //   setPurpose('rains');
      //   break;
      // case 'tips':
      //   setPurpose('tips');
      //   break;
      case 'casino':
        getCasinoTransactionData();
        break;
      // case 'redeem_refund':
      //   setPurpose('redeem_refund');
      //   break;
      // case 'bonus_cash':
      //   setPurpose('bonus_cash');
      //   break;
      // case 'bonus_deposit':
      //   setPurpose('bonus_deposit');
      //   break;
      // case 'bonus_referral':
      //   setPurpose('bonus_referral');
      //   break;
      // case 'bonus_to_cash':
      //   setPurpose('bonus_to_cash');
      //   break;
      // case 'bonus_forfeit':
      //   setPurpose('bonus_forfeit');
      //   break;
      // case 'bonus_win':
      //   setPurpose('bonus_win');
      //   break;
      // case 'faucet_awail':
      //   setPurpose('faucet_awail');
      //   break;
      // default:
      //   setPurpose('purchase');
      //   break;
    }
  }, [active]);

  const Components = COMPONENT_MAPPING?.[active];

  return (
    <div className="flex justify-center items-center flex-col w-full">
      <Tabs options={options} active={active} setActive={setActive} />
      {Components ? (
        <div className="w-full min-h-[200px] max-h-[280px]  overflow-scroll">
          <Components
            limit={6}
            loading={loading}
            casinoData={casinoData}
            data={data}
          />
        </div>
      ) : null}
    </div>
  );
};

export default Tab;

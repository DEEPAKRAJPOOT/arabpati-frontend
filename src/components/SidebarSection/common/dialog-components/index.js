import Notice from '@/components/notice/components';
import UserInfo from '@/components/UserInfo/components';
import Logout from '@/components/logout/components';
import Transactions from '@/components/transaction/components';
import Seed from '@/components/Seed/components';
import TaskList from '@/components/TaskList/components';
import Vip from '@/components/vip/components';
import Faucet from '@/components/faucet/components';
import LiveSupport from '@/components/live-support/component';
const COMPONENT_MAPPING = {
  tasklist: TaskList,
  notice: Notice,
  'my-account': UserInfo,
  logout: Logout,
  transactions: Transactions,
  seed: Seed,
  vip: Vip,
  faucet: Faucet,
  livesupport: LiveSupport,
};
const DialogComponentsMapping = ({ isOpen, handleClick, activeUrl }) => {
  const COMPONENT = COMPONENT_MAPPING?.[activeUrl];

  return COMPONENT ? (
    <COMPONENT isOpen={isOpen} handleClick={handleClick} />
  ) : null;
};

export default DialogComponentsMapping;

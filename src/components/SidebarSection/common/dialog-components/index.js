import TaskList from '@/components/tasklist/components';
import Notice from '@/components/notice/components';
import UserInfo from '@/components/UserInfo/components';
import Logout from '@/components/logout/components';
import Transactions from '@/components/transaction/components';
import Seed from '@/components/Seed/components';
const COMPONENT_MAPPING = {
  tasklist: TaskList,
  notice: Notice,
  'my-account': UserInfo,
  logout: Logout,
  transactions: Transactions,
  seed: Seed,
};
const DialogComponentsMapping = ({ isOpen, handleClick, activeUrl }) => {
  const COMPONENT = COMPONENT_MAPPING?.[activeUrl];

  return COMPONENT ? (
    <COMPONENT isOpen={isOpen} handleClick={handleClick} />
  ) : null;
};

export default DialogComponentsMapping;

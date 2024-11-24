import TaskList from '@/components/TaskList/components';
import Notice from '@/components/notice/components';
import UserInfo from '@/components/UserInfo/components';
import Logout from '@/components/logout/components';
const COMPONENT_MAPPING = {
    tasklist: TaskList,
    notice: Notice,
    'my-account': UserInfo,
    logout: Logout,
};
const DialogComponentsMapping = ({ isOpen, handleClick, activeUrl }) => {
    const COMPONENT = COMPONENT_MAPPING?.[activeUrl];

    return COMPONENT ? <COMPONENT isOpen={isOpen} handleClick={handleClick} /> : null;

};

export default DialogComponentsMapping;
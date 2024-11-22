import { useForm } from 'react-hook-form';
import { BASIC_INFO_FORM_CONTROLS } from '../constant';
import { updateUser } from '@/services/putReguest';
const BasicInformation = () => {
    const { control, handleSubmit } = useForm({
        mode: 'onBlur',
    });
    const onSubmit = async (data) => {
        try {
            const response = await updateUser(data);
            console.log('User updated successfully:', response);
        } catch (error) {
            console.error('Error updating user:', error);
        }
    };
    return { control, handleSubmit, onSubmit, controls: BASIC_INFO_FORM_CONTROLS };
};
export default BasicInformation;
import { useForm } from 'react-hook-form';
import { BASIC_INFO_FORM_CONTROLS } from '../constant';
const BasicInformation = () => {
    const { control, handleSubmit } = useForm({
        mode: 'onBlur',
    });
    const onSubmit = async (data) => {
        console.log(data);
    };
    return { control, handleSubmit, onSubmit, controls: BASIC_INFO_FORM_CONTROLS };
};
export default BasicInformation;
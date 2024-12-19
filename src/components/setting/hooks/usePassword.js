'use client';
import { useForm } from 'react-hook-form';
const usePassword = () => {
    const { control, handleSubmit } = useForm({
        mode: 'onBlur',
    });
    const onSubmit = async () => {

    };
    return { control, handleSubmit, onSubmit };
};
export default usePassword;
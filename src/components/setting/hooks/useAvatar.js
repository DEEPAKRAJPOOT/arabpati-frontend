import { updateUser } from '@/services/putReguest';
import { useState } from 'react';

const useAvatar = () => {
    const [file, setFile] = useState('');
    const onSubmit = async (event) => {
        event.preventDefault();
        const formData = new FormData();
        formData.append('profileImage', file.target.files[0]);
        const payload = { profileImage: file.target.files[0] };
        try {
            const response = await updateUser(payload);
            console.log('resr', response);


        }
        // catch (apiError) {
        //   setError(apiError.message || 'Something went wrong!');
        // } 
        finally {
            // setLoading(false);
        }
    };
    return { onSubmit, setFile };
};

export default useAvatar;
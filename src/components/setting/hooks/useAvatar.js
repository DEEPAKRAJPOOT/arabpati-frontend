import { updateUser } from '@/services/putReguest';
import { useState } from 'react';

const useAvatar = () => {
    const [file, setFile] = useState(null);
    const onSubmit = async (event) => {
        event.preventDefault();
        const payload = { profileImage: file };
        try {
            await updateUser(payload);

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
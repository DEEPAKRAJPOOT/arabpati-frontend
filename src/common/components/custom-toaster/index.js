'use client';

import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';

const CustomToast = ({
  showToast,
  setShowToast,
  message,
  status,
  duration = 3000,
}) => {
  const { toast } = useToast();
  const isSuccess = status === 'success';
  useEffect(() => {
    if (showToast) {
      toast({
        title: status === 'success' ? 'Success!' : 'Error!',
        description:
          message ||
          (status === 'success'
            ? 'Operation completed successfully.'
            : 'Something went wrong.'),
        onClose: () => setShowToast(false),
        className: `fixed top-4 right-4 z-50 w-[30%] text-white border shadow-lg rounded-md p-4 ${
          isSuccess
            ? 'bg-green-500 border-green-600'
            : 'bg-red-500 border-red-600'
        }`,
      });
      const timeout = setTimeout(() => {
        setShowToast(false);
      }, duration);

      return () => clearTimeout(timeout);
    }
  }, [showToast, message, status, toast, setShowToast, duration]);

  return null;
};

export default CustomToast;

'use client';

import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';

function useProfile() {
  const { t } = useTranslation();
  const { push } = useRouter();
  const handleProfileSection = (page) => {
    if (page)
      push(`/${page}`);
  };
  return {
    handleProfileSection,
    t,
    push
  };
}

export default useProfile;
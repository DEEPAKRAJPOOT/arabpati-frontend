import { useTranslation } from 'react-i18next';

const useFavourite = () => {
  const { t } = useTranslation();
  const handleFav = () => {};
  return {
    handleFav,
    t,
  };
};

export default useFavourite;

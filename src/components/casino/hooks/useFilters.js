import { getCategoryList, getProviderList } from '@/services/getRequests';
import { useEffect, useState } from 'react';

const useFilter = () => {
  const [providerOptions, setProviderOptions] = useState([]);
  const [categoryOptions, setCategoryOptions] = useState([]);
  const [providerLoading, setProviderLoading] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const handleProviderChange = (value) => {
    setSelectedProvider(value);
  };
  const handleCategoryChange = (value) => {
    setSelectedCategory(value);
  };

  const getProviderGames = async () => {
    setProviderLoading(true);
    try {
      const response = await getProviderList();
      const options = response?.data?.count
        ?.map((item) => ({
          label: item?.name?.EN,
          value: item?.id,
        }))
        .filter((option) => option.label && option.value);
      setProviderOptions(options);
    } catch (err) {
      console.log(err.message);
    } finally {
      setProviderLoading(false);
    }
  };

  const getCategoryGames = async () => {
    setProviderLoading(true);
    try {
      const response = await getCategoryList();
      const options = response?.data?.casinoCategories.rows
        ?.map((item) => ({
          label: item?.name?.EN,
          value: item?.id,
        }))
        .filter((option) => option.label && option.value);
      setCategoryOptions(options);
    } catch (err) {
      console.log(err.message);
    } finally {
      setProviderLoading(false);
    }
  };

  useEffect(() => {
    getProviderGames();
    getCategoryGames();
  }, []);

  return {
    providerLoading,
    providerOptions,
    providerId: selectedProvider,
    categoryId: selectedCategory,
    handleProviderChange,
    categoryOptions,
    handleCategoryChange,
  };
};

export default useFilter;

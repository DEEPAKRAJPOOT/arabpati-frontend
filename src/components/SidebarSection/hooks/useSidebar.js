'use client';
import { useStateContext } from '@/store';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getCategoryList, getProviderList } from '@/services/getRequests';
import { isEmpty } from '@/lib/utils';
import { sidebarData } from '../constant';
const useSidebar = () => {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [activeUrl, setActiveUrl] = useState('');
  const [openDropdown, setOpendropdown] = useState(false);
  const [categoryOptions, setCategoryOptions] = useState([]);
  const [providerOptions, setProviderOptions] = useState([]);
  const { t } = useTranslation();

  const { dispatch, state } = useStateContext();

  const handleClick = (value) => {
    setIsOpen(!isOpen);
    setActiveUrl(value);
    setOpendropdown(false);
  };

  const toggleDropdown = (id) => {
    if (id === openDropdown) {
      setOpendropdown(false);
      return;
    }
    setOpendropdown(id);
  };

  const handleRedirect = (url) => {
    router.push(url);
    setOpendropdown(false);

    dispatch({
      type: 'SET_LEFT_PANEL',
      payload: false,
    });
  };

  const getAllCategory = async () => {
    try {
      const response = await getCategoryList();
      const cateOptions = response?.data?.casinoCategories?.rows?.map((item) => ({ ...item, title: item?.name?.EN, url: `/category/${item?.id}` }));
      setCategoryOptions(cateOptions);
    } catch (error) {
      console.log(error);
    }
  };

  const getAllProvider = async () => {
    try {
      const response = await getProviderList();
      const providerOptions = response?.data?.count?.map((item) => ({ ...item, title: item?.name?.EN, url: `/provider/${item?.id}` }));
      setProviderOptions(providerOptions);
    } catch (error) {
      console.log(error);
    }
  };

  const updateSidebarData = sidebarData.map((item) => {
    if (item?.title === 'Category') {
      return { ...item, options: categoryOptions };
    } else if (item?.title === 'Provider') {
      return { ...item, options: providerOptions };
    } else {
      return item;
    }
  });

  useEffect(() => {
    if (!isEmpty(state?.user)) {
      getAllCategory();
      getAllProvider();
    }
  }, [state]);

  return {
    isOpen,
    handleClick,
    activeUrl,
    openDropdown,
    setOpendropdown,
    toggleDropdown,
    handleRedirect,
    categoryOptions,
    updateSidebarData,
    t,
  };
};
export default useSidebar;

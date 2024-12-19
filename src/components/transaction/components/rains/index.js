'use client';
import CustomNoDataFound from '@/common/components/custom-noData';
import { isEmpty } from '@/lib/utils';
import { TABLE_CONFIG } from '../../constants';
import useTransactionColList from '../../hooks/useTransactionColList';
import Table from '../table';

const Rains = () => {
  const { buyData } = useTransactionColList();
  if (isEmpty(buyData)) {
    return <CustomNoDataFound />;
  }
  return (
    <div className="mt-2">
      <Table data={buyData} controls={TABLE_CONFIG} />
    </div>
  );
};

export default Rains;

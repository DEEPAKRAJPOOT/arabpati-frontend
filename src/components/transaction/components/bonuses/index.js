'use client';
import CustomTableCard from '@/common/components/custom-table';
import React from 'react';
import { TRANSACTION_TABLE_CONFIG } from '../../constants';
import useTransactionColList from '../../hooks/useTransactionColList';
import CustomTableSkeleton from '@/common/components/custom-table-skeleton';
import Image from 'next/image';
import { historyNoData } from '@/assets/png';
import { isEmpty } from '@/lib/utils';

const Bonuses = () => {
  const {data,limit,loading}=useTransactionColList();
  if (loading)
    return (
      <CustomTableSkeleton rows={limit} columns={TRANSACTION_TABLE_CONFIG.length} />
    );
  if (isEmpty(data)) {
    return (
      <div className="flex flex-col items-center mt-4">
        <Image src={historyNoData} alt="No data available" width={180} height={180} />
        <p className="text-gray-500 mt-2">No data available</p>
      </div>
    );
  }

  return (
    <div className="mt-2 w-full">
      <CustomTableCard data={data} controls={TRANSACTION_TABLE_CONFIG} />
    </div>
  );
};

export default Bonuses;

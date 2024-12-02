'use client';
import React from 'react';
import { REDEEM_TABLE_CONFIG } from '../../constants';
import useRedeem from '../../hooks/useRedeem';
import Table from '../table';
import CustomTableSkeleton from '@/common/components/custom-table-skeleton';

const Redeem = () => {
  const { redeemData, redeemLoading, limit } = useRedeem();
  // if (redeemLoading) return <CustomListSkeleton rows={limit} />;
  if (redeemLoading) return <CustomTableSkeleton rows={limit} columns={REDEEM_TABLE_CONFIG.length} />;
  return (
    <div className="mt-2 w-full">
      <Table data={redeemData} controls={REDEEM_TABLE_CONFIG} />
    </div>
  );
};

export default Redeem;

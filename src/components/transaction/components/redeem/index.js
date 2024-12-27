'use client';
// import CustomTableCard from '@/common/components/custom-table';
import CustomNoDataFound from '@/common/components/custom-noData';
import CustomTableSkeleton from '@/common/components/custom-table-skeleton';
import { isEmpty } from '@/lib/utils';
import { TRANSACTION_TABLE_CONFIG } from '../../constants';
import Table from '../table';

const Redeem = ({ data, limit, loading }) => {
  // const { redeemData, redeemLoading, limit } = useRedeem();
  if (loading)
    return (
      <CustomTableSkeleton
        rows={limit}
        columns={TRANSACTION_TABLE_CONFIG.length}
      />
    );
  if (isEmpty(data)) {
    return <CustomNoDataFound className="h-[260]" />;
  }

  return (
    <div className="mt-2 w-full">
      <Table data={data} controls={TRANSACTION_TABLE_CONFIG} />
    </div>
  );
};

export default Redeem;

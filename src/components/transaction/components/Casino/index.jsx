'use client';
import CustomNoDataFound from '@/common/components/custom-noData';
import CustomTableSkeleton from '@/common/components/custom-table-skeleton';
import { isEmpty } from '@/lib/utils';
import { CASINO_TABLE_CONFIG } from '../../constants';
import Table from '../table';
// import CustomTableCard from '@/common/components/custom-table';

const Casino = ({ limit, loading, casinoData }) => {
  // const { casinoData, limit,casinoLoading } = useCasinoTransaction();
  if (loading)
    return (
      <CustomTableSkeleton rows={limit} columns={CASINO_TABLE_CONFIG.length} />
    );
  if (isEmpty(casinoData)) {
    return <CustomNoDataFound />;
  }
  return (
    <div className="mt-2 w-full">
      <Table data={casinoData} controls={CASINO_TABLE_CONFIG} />
    </div>
  );
};

export default Casino;

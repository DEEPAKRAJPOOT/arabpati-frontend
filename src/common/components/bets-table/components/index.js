'use client';

import React from 'react';
import {
  COMMON_TABLE_CONFIG,
  MY_PLAYS_TABLE_CONFIG,
  rowLimitOptions,
  tablePlayOptions,
} from '../constant';
import useBetsTable from '../hooks/useBetsTable';
import Tabs from '../../custom-tab';
import CustomTableCard from '../../custom-table';
import Image from 'next/image';
import { winner } from '@/assets/png';
import WinnersCard from '../common/winners-card';
import { winnersData } from '../common/constant';
import CustomSelect from '../../custom-select';

const BetsTable = () => {
  const {
    active,
    setActive,
    commonTableColumnList,
    myPlaysTableColumnList,
    selectedRowLimit,
    handleRowLimitChange,
    t,
  } = useBetsTable();

  return (
    <>
      <div className="flex justify-between items-center">
        <Tabs
          options={tablePlayOptions}
          active={active}
          setActive={setActive}
        />
        <CustomSelect
          options={rowLimitOptions}
          selectedValue={selectedRowLimit}
          onValueChange={handleRowLimitChange}
          className="sm:w-[60px] w-[17%]"
        />
      </div>
      <div className="mt-6">
        {active === 'rareWin' && (
          <div className="bg-[rgb(var(--lb-blue-900))]">
            <div className="flex">
              <div className="relative mx-auto my-6">
                <Image src={winner} alt="winner-tag" />
                <span className="absolute top-0 translate-x-[65%] translate-y-[45%] font-bold text-sm">
                  {t('Biggest Win Weekly')}
                </span>
              </div>
            </div>
            <div className="flex gap-3 p-4">
              {winnersData?.map((data = {}) => (
                <WinnersCard key={data?.playId} data={data} />
              ))}
            </div>
          </div>
        )}

        <CustomTableCard
          data={
            active === 'myPlays'
              ? myPlaysTableColumnList
              : commonTableColumnList
          }
          controls={
            active === 'myPlays' ? MY_PLAYS_TABLE_CONFIG : COMMON_TABLE_CONFIG
          }
        />
      </div>
    </>
  );
};

export default BetsTable;

'use client';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const useBetsTable = () => {
  const { t } = useTranslation();
  const [active, setActive] = useState('myPlays');
  const [selectedRowLimit, setSetSelectedRowLimit] = useState('11');

  const handleRowLimitChange = (value) => {
    setSetSelectedRowLimit(value);
  };

  const commonTableColumnList = [
    {
      game: 'RouletteSoLo',
      playId: 7126287688,
      user: 'Mark34',
      time: '07:29:55 PM',
      amount: '5.00',
      multiplier: '0.00x',
      result: '-5.00',
    },
    {
      game: 'Limbo',
      playId: 4526287688,
      user: 'test55',
      time: '08:55:55 PM',
      amount: '6.00',
      multiplier: '0.00x',
      result: '-6.00',
    },
  ];
  const myPlaysTableColumnList = [
    {
      game: 'Limbo',
      playId: 6626287688,
      time: '03:26:55 PM',
      amount: '5.00',
      multiplier: '0.00x',
      result: '-5.00',
      balance: '31901.99',
    },
    {
      game: 'Dice',
      playId: 4426287688,
      time: '05:29:55 PM',
      amount: '5.00',
      multiplier: '0.00x',
      result: '-5.00',
      balance: '31901.94',
    },
  ];

  return {
    active,
    setActive,
    commonTableColumnList,
    myPlaysTableColumnList,
    selectedRowLimit,
    handleRowLimitChange,
    t,
  };
};

export default useBetsTable;

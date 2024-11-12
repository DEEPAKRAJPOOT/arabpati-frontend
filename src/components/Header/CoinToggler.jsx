'use client';

import React, { useState } from 'react';
import { ToggleGroup, ToggleGroupItem } from '../ui/toggle-group';
import { Coins, DollarSign } from 'lucide-react';
import { CURRENCY } from '@/constants';
import Image from 'next/image';

function CoinToggler() {
  const [selectedCoin, setSelectedCoin] = useState('gold');

  return (
    <ToggleGroup
      type="single"
      value={selectedCoin}
      onValueChange={(value) => setSelectedCoin(value)}
      className="flex items-center space-x-2 p-2 bg-blue-900 rounded-full"
    >
      {CURRENCY.map((currency) => {
        return (
          <ToggleGroupItem
            key={currency.value}
            value={currency.value}
            className={`flex items-center px-3 py-1 rounded-full ${selectedCoin === 'gold' ? 'bg-yellow-500 text-white' : 'text-yellow-500'
              }`}
          >
            <Image src={currency.icon} alt="currency" />
            1000.00 {currency.label}
          </ToggleGroupItem>
        )
          ;
      })}
    </ToggleGroup>
  );
}

export default CoinToggler;
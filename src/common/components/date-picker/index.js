'use client';

import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import * as React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

function CustomDatePicker({ onChange, className, ...props }) {
  const [date, setDate] = React.useState(null);
  const [isOpen, setIsOpen] = React.useState(false);

  const handleSelect = (selectedDate) => {
    setDate(selectedDate);
    if (onChange) {
      onChange(selectedDate);
    }
    setIsOpen(false);
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            'w-full justify-start text-left font-normal p-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500',
            !date && 'text-gray-500',
            className
          )}
        >
          {date ? date.toLocaleDateString() : <span>Pick a date</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-auto p-0 bg-white rounded-lg shadow-lg border border-gray-200"
        align="start"
      >
        <DatePicker
          selected={date}
          onChange={handleSelect}
          showTimeSelect={false}
          inline
          showYearDropdown
          dropdownMode="select"
          onClickOutside={() => setIsOpen(false)}
          {...props}
        />
      </PopoverContent>
    </Popover>
  );
}

export default CustomDatePicker;

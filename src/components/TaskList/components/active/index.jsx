import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { taskListData } from '../../constants';

const Active = () => {
  return (
    <div className="mt-3 w-full">
      {taskListData?.map(
        ({
          title,
          // gcValue,
          // treasureChest,
          //  scValue,
          //  missionTarget = []
        }) => (
          <Accordion type="single" collapsible className="mt-4">
            <AccordionItem value="item-1" className="border-b-0">
              <AccordionTrigger className="bg-[#102f5c] text-white rounded px-3 hover:bg-[#102f5c] hover:no-underline">
                <div>{title}</div>
              </AccordionTrigger>
              <AccordionContent className="bg-[rgb(var(--lb-blue-900))]">
                Yes. It adheres to the WAI-ARIA design pattern.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        )
      )}
    </div>
  );
};

export default Active;

'use client';
import { noDataTickit } from '@/assets/png';
import { chevronLeft, cross, tickets } from '@/assets/svg';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import React from 'react';
import useTicket from '../hook/useTicket';
import CustomSelect from '@/common/components/custom-select';
import { selectOptions } from '../constant';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const Tickets = () => {
  const { createTicket, handleClick } = useTicket();
  return (
    <div className="bg-[hsl(var(--main-background))] pb-5">
      <div className="font-bold text-2xl h-16 flex  justify-between items-center  my-6">
        {createTicket && <button onClick={handleClick} className="text-white  flex items-center mx-3 hover:bg-transparent">
          <Image src={chevronLeft} alt='back'/>Back</button>}
        <div className="flex mx-6">
          <Image src={tickets} alt="tickets" />
          <h1 className="font-bold text-2xl mx-3">Tickets</h1>
        </div>
        <Image
          src={cross}
          alt="close icon"
          // onClick={handleClose}
          className="invert hover:bg-gray-500 rounded-xl mx-6"
        />
      </div>
      <div className="w-[95%] mx-auto py-5 bg-[rgb(var(--lb-blue-300))] rounded-sm">
        <div className="w-[93%] mx-auto border border-dotted border-white flex items-center justify-center flex-col pb-3 rounded-sm">
          {createTicket ? (
            <>
              <div className="w-[100%] px-3 border-b border-dotted border-white py-2 mb-2">
                <ol className="w- text-sm text-[rgb(var(--lb-blue-200))] ">
                  <h3>Notice</h3>
                  <li>
                    1. Ticket is only used to solve problems. For more
                    discussion, please contact online customer service.
                  </li>
                  <li>
                    2. If the topic of the question is incorrectly selected, the
                    ticket will be closed directly.
                  </li>
                  <li>
                    3. Ticket response time is usually 2 to 24 hours, please be
                    patient.
                  </li>
                  <li>
                    4. Response speed on weekends will be slower than usual
                  </li>
                </ol>
              </div>
              <div className="w-[100%] px-3 mb-2">
                <h3 className="text-white font-bold text-sm">
                  Create a New Ticket
                </h3>
                <CustomSelect options={selectOptions} className="w-full mt-2" />
                <form>
                  <Input
                    type="text"
                    placeholder="Subject"
                    className="text-white my-2 rounded-md bg-[rgb(var(--lb-blue-900))] p-5 border-2 border-[rgb(var(--lb-blue-400))]"
                  />
                  <Textarea
                    placeholder="Describe the problem you're having in great detail"
                    className="text-white w-full my-2 rounded-md bg-[rgb(var(--lb-blue-900))] p-5 border-2 border-[rgb(var(--lb-blue-400))]"
                  />
                  <div className='w-full flex justify-center my-2'>
                    <Button
                      // onClick={handleClick}
                      className="bg-green-400 p-5 px-10 hover:bg-green-300 cursor-pointer font-bold text-black "
                    >
                      Submit
                    </Button>
                  </div>
                </form>
              </div>
            </>
          ) : (
            <>
              <Image
                src={noDataTickit}
                alt="no Data Ticket"
                height={180}
                width={180}
              />
              <p className="py-2 text-[rgb(var(--lb-blue-200))]">
                You don't have any open tickets
              </p>

              <Button
                onClick={handleClick}
                className="bg-green-400 p-5 hover:bg-green-300 cursor-pointer font-bold text-black"
              >
                Create New Ticket
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Tickets;

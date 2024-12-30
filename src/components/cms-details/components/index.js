'use client';
import React from 'react';
import useCmsDetails from '../hooks/useCmsDetails';
import { Skeleton } from '@/components/ui/skeleton';

const CmsDetails = () => {
  const { cmsDetails, cmsLoading } = useCmsDetails();
  if (cmsLoading)
    return (
      <div>
        {Array.from(new Array(15)).map((_, rowIndex) => (
          <Skeleton
            key={rowIndex}
            className="h-6 bg-[rgb(var(--lb-blue-300))] m-2"
          />
        ))}
      </div>
    );
  return (
    <div className="p-5 bg-[hsl(var(--main-background))] ">
        <h1 className="text-xl text-white mb-3 font-extrabold  ">{cmsDetails?.title?.EN}</h1>
        <div
          className="text-white text-sm bg-[rgb(var(--lb-blue-900))] p-5"
          dangerouslySetInnerHTML={{ __html: cmsDetails?.content?.EN }}
        />
    </div>
  );
};

export default CmsDetails;

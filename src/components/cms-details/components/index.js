'use client';
import React from 'react';
import useCmsDetails from '../hooks/useCmsDetails';

const CmsDetails = () => {
  const {
    cmsDetails,
    // cmsLoading, cmsError
  } = useCmsDetails();
  return (
    <div>
      <div dangerouslySetInnerHTML={{ __html: cmsDetails?.EN }} />
    </div>
  );
};

export default CmsDetails;

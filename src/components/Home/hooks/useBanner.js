import React, { useCallback, useState } from 'react';

function useBanner() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [api, setApi] = useState(null);

  const onSelect = useCallback(() => {
    if (api) {
      setSelectedIndex(api.selectedScrollSnap());
    }
  }, [api]);

  React.useEffect(() => {
    if (!api) return;
    api.on('select', onSelect);
    return () => api.off('select', onSelect);
  }, [api, onSelect]);
  return {
    selectedIndex,
    setApi,
    api
  };
}

export default useBanner;

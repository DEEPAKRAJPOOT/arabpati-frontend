'use client';
/* eslint-disable no-undef */
import { Button } from '@/components/ui/button';
import { useIsMobile } from '@/hooks/use-mobile';
const PaginationSection = ({
  limit,
  totalCount,
  setLimit,
  loading,
  renderLoading,
}) => {
  const isMobile = useIsMobile();
  const defaultLimit = isMobile ? 9 : 10;

  const onShowMore = () => {
    const remaining = totalCount - limit;

    if (limit >= totalCount) {
      setLimit(defaultLimit);
    } else {
      setLimit(limit + (remaining < defaultLimit ? remaining : defaultLimit));
    }
    // window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      {loading ? (
        renderLoading()
      ) : (
        <div className="flex flex-col items-center my-5">
          <div className="flex items-center text-white text-lg font-semibold space-x-2 mt-1">
            <span className="font-bold">{limit}</span>
            <span>Out of</span>
            <span className="font-bold">{totalCount}</span>
            <span>games displayed</span>
          </div>
          {limit >= totalCount || (
            <Button
              onClick={onShowMore}
              className="flex items-center justify-center text-white px-6 py-2 rounded-md mt-5 bg-purple-900 hover:bg-purple-800 transition focus:outline-none"
            >
              Show More
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default PaginationSection;

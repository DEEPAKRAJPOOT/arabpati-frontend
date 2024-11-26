import { Skeleton } from '../ui/skeleton';

export default function Loading() {
  return (
    <div className="space-y-2">
      <Skeleton className="h-2 w-[130px] bg-[#102f5c] !mb-3" />
      <Skeleton className="h-2 w-[110px] bg-[#102f5c] !mb-3" />
      <Skeleton className="h-2 w-[140px] bg-[#102f5c] !mb-3" />
      <Skeleton className="h-2 w-[120px] bg-[#102f5c] !mb-3" />
      <Skeleton className="h-2 w-[130px] bg-[#102f5c] !mb-3" />
      <Skeleton className="h-2 w-[120px] bg-[#102f5c] !mb-3" />
      <Skeleton className="h-2 w-[130px] bg-[#102f5c] !mb-3" />
    </div>
  );
}

import { Skeleton } from '@/components/ui/skeleton';

export default function CustomCardSkeleton({ rows = 10 }) {
  return (
    <div className="flex flex-wrap gap-4 mt-4 h-full w-full">
      {Array.from(new Array(rows)).map((_, rowIndex) => (
        <div key={rowIndex} className="flex-none max-w-[170px] w-full">
          <Skeleton
            className="h-[200px] w-full bg-[rgb(var(--lb-blue-300))] rounded-md"
          />
        </div>
      ))}
    </div>
  );
}

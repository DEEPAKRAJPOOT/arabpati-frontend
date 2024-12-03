import { Skeleton } from '@/components/ui/skeleton';

export default function CustomCardSkeleton({ rows = 10 }) {
  return (
    <div className="flex flex-wrap gap-2 mt-4 w-full">
      {Array.from(new Array(rows)).map((_, rowIndex) => (
        <div
          key={rowIndex}
          className="flex-none relative overflow-hidden rounded-lg transition-all duration-200 ease-in-out 
             w-[110px] h-[147px] md:w-[160px] md:h-[213px] lg:w-[125px] lg:h-[167px] xl:w-[155px] xl:h-[207px]"
        >
          <Skeleton className="w-full h-full bg-[rgb(var(--lb-blue-300))]" />
        </div>
      ))}
    </div>
  );
}

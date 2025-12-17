import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function CharacterSkeleton() {
  return (
    <Card className="overflow-hidden border-zinc-800 bg-zinc-900/50">
      <Skeleton className="aspect-square w-full bg-zinc-800" />
      <CardContent className="space-y-3 p-4">
        <div>
          <Skeleton className="mb-2 h-6 w-3/4 bg-zinc-800" />
          <Skeleton className="h-4 w-1/2 bg-zinc-800" />
        </div>
        <div className="flex items-center justify-between">
          <Skeleton className="h-4 w-16 bg-zinc-800" />
          <Skeleton className="h-4 w-8 bg-zinc-800" />
        </div>
        <div className="space-y-1 border-t border-zinc-800 pt-3">
          <Skeleton className="h-3 w-24 bg-zinc-800" />
          <Skeleton className="h-4 w-full bg-zinc-800" />
        </div>
      </CardContent>
    </Card>
  );
}

export function CharacterListItemSkeleton() {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
      {/* Avatar */}
      <Skeleton className="size-16 shrink-0 rounded-lg bg-zinc-800" />

      {/* Main Info */}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-center gap-2">
          <Skeleton className="h-6 w-40 bg-zinc-800" />
          <Skeleton className="h-5 w-16 bg-zinc-800" />
        </div>
        <Skeleton className="h-4 w-32 bg-zinc-800" />
      </div>

      {/* Location */}
      <div className="hidden min-w-0 flex-1 flex-col gap-1 md:flex">
        <Skeleton className="h-3 w-24 bg-zinc-800" />
        <Skeleton className="h-4 w-32 bg-zinc-800" />
      </div>

      {/* Origin */}
      <div className="hidden min-w-0 flex-1 flex-col gap-1 lg:flex">
        <Skeleton className="h-3 w-16 bg-zinc-800" />
        <Skeleton className="h-4 w-28 bg-zinc-800" />
      </div>

      {/* ID */}
      <Skeleton className="h-4 w-8 shrink-0 bg-zinc-800" />
    </div>
  );
}

export function CharacterGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <CharacterSkeleton key={i} />
      ))}
    </div>
  );
}

export function CharacterListSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="flex flex-col gap-3">
      {Array.from({ length: count }).map((_, i) => (
        <CharacterListItemSkeleton key={i} />
      ))}
    </div>
  );
}

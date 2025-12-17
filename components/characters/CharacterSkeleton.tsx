import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function CharacterSkeleton() {
  return (
    <Card className="overflow-hidden border-border bg-card">
      <Skeleton className="aspect-square w-full bg-muted" />
      <CardContent className="space-y-3 p-4">
        <div>
          <Skeleton className="mb-2 h-6 w-3/4 bg-muted" />
          <Skeleton className="h-4 w-1/2 bg-muted" />
        </div>
        <div className="flex items-center justify-between">
          <Skeleton className="h-4 w-16 bg-muted" />
          <Skeleton className="h-4 w-8 bg-muted" />
        </div>
        <div className="space-y-1 border-t border-border pt-3">
          <Skeleton className="h-3 w-24 bg-muted" />
          <Skeleton className="h-4 w-full bg-muted" />
        </div>
      </CardContent>
    </Card>
  );
}

export function CharacterListItemSkeleton() {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
      {/* Avatar */}
      <Skeleton className="size-16 shrink-0 rounded-lg bg-muted" />

      {/* Main Info */}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-center gap-2">
          <Skeleton className="h-6 w-40 bg-muted" />
          <Skeleton className="h-5 w-16 bg-muted" />
        </div>
        <Skeleton className="h-4 w-32 bg-muted" />
      </div>

      {/* Location */}
      <div className="hidden min-w-0 flex-1 flex-col gap-1 md:flex">
        <Skeleton className="h-3 w-24 bg-muted" />
        <Skeleton className="h-4 w-32 bg-muted" />
      </div>

      {/* Origin */}
      <div className="hidden min-w-0 flex-1 flex-col gap-1 lg:flex">
        <Skeleton className="h-3 w-16 bg-muted" />
        <Skeleton className="h-4 w-28 bg-muted" />
      </div>

      {/* ID */}
      <Skeleton className="h-4 w-8 shrink-0 bg-muted" />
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

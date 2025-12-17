import { Suspense } from 'react';
import { fetchCharacters } from '@/services/api/character-api';
import { CharacterFilters } from '@/types/api-types';
import { CharactersContent } from '@/components/characters';
import { CharacterGridSkeleton } from '@/components/characters';

interface HomePageProps {
  searchParams: Promise<{
    status?: string;
    gender?: string;
    page?: string;
  }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;

  const filters: CharacterFilters = {
    status: params.status as CharacterFilters['status'],
    gender: params.gender as CharacterFilters['gender'],
    page: params.page ? Number(params.page) : 1,
  };

  const initialData = await fetchCharacters(filters);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🛸</span>
              <div>
                <h1 className="text-xl font-bold text-foreground">
                  Rick and Morty
                </h1>
                <p className="text-sm text-muted-foreground">
                  Character Explorer
                </p>
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              {initialData.info.count} characters found
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <Suspense fallback={<CharacterGridSkeleton />}>
          <CharactersContent
            initialData={initialData}
            initialFilters={filters}
          />
        </Suspense>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            Data provided by{' '}
            <a
              href="https://rickandmortyapi.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Rick and Morty API
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

import { CharacterApiResponse, CharacterFilters } from '@/types/api-types';

const BASE_URL = 'https://rickandmortyapi.com/api';

function buildQueryString(filters: CharacterFilters): string {
  const queryParams = new URLSearchParams();
  if (filters.status)
    queryParams.append('status', filters.status.toLowerCase());
  if (filters.gender)
    queryParams.append('gender', filters.gender.toLowerCase());
  if (filters.name) queryParams.append('name', filters.name);
  if (filters.page) queryParams.append('page', filters.page.toString());
  return queryParams.toString();
}

export async function fetchCharacters(
  filters: CharacterFilters = {}
): Promise<CharacterApiResponse> {
  const queryString = buildQueryString(filters);
  const url = `${BASE_URL}/character?${queryString}`;

  const response = await fetch(url, {
    next: {
      revalidate: 60,
    },
  });

  if (!response.ok) {
    if (response.status === 404) {
      return {
        info: { count: 0, pages: 0, next: null, prev: null },
        results: [],
      };
    }
    throw new Error(`API Error: ${response.status}`);
  }

  return response.json();
}

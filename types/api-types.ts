import { Character, CharacterGender, CharacterStatus } from "./characters";

export interface ApiMeta {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

export interface CharacterApiResponse {
  info: ApiMeta;
  results: Character[];
}

export interface CharacterFilters {
  status?: CharacterStatus;
  gender?: CharacterGender;
  page?: number;
  name?: string;
}

export interface CharactersQueryParams {
  status?: string;
  gender?: string;
  name?: string;
  page?: string;
}

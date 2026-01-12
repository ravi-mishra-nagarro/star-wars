import type { Person, Planet } from '../types/apiResponse';


const BASE_URL = 'https://swapi.info/api';

export async function get<T>(
  endpoint: string,
  signal?: AbortSignal
): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`, { signal });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export function searchPeople(query: string) {
  return get<Person[]>(
    `/people/?search=${encodeURIComponent(query)}`
  );
}

export function searchPlanets(
  query: string,
  signal?: AbortSignal
) {
  return get<Planet[]>(
    `/planets/?search=${encodeURIComponent(query)}`,
    signal
  );
}

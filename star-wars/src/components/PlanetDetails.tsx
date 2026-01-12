import type { Planet } from '../types/apiResponse';

export function PlanetDetails({ planet }: { planet: Planet }) {
  return (
    <>
      <h2>{planet.name}</h2>
      <p><strong>Climate:</strong> {planet.climate}</p>
      <p><strong>Terrain:</strong> {planet.terrain}</p>
      <p><strong>Population:</strong> {planet.population}</p>
      <p><strong>Gravity:</strong> {planet.gravity}</p>
      <p><strong>Diameter:</strong> {planet.diameter}</p>
    </>
  );
}
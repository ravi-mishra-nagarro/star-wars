import type { Planet } from "../types/apiResponse";
import styles from "./PlanetCard.module.css";

interface Props {
  planet: Planet;
  onClick: () => void;
}

export function PlanetCard({ planet, onClick }: Props) {
  const population =
    planet.population === "unknown" ? null : Number(planet.population);

  const barStyle = population ? getBarStyle(population) : null;

  function normalizePopulation(population: number) {
    const log = Math.log10(population);

    const min = 3;
    const max = 11;

    return Math.min(Math.max((log - min) / (max - min), 0), 1);
  }

  function getBarStyle(population: number) {
    const normalized = normalizePopulation(population);
    console.log(normalized);

    if (normalized < 0.33) {
      return {
        width: `${normalized * 100}%`,
        background: "#4caf50",
      };
    }

    if (normalized > 0.66) {
      return {
        width: `${normalized * 100}%`,
        background: "#f44336",
      };
    }

    return {
      width: `${normalized * 100}%`,
      background: "linear-gradient(90deg, #4caf50, #ff9800, #f44336)",
    };
  }

  return (
    <div
      className={styles.card}
      style={{ fontSize: `calc(${normalizePopulation(+planet.population)} + 1rem)` }}
      onClick={onClick}
    >
      <h3>{planet.name}</h3>
      <p>Population: {planet.population}</p>

      {barStyle && (
        <div className={styles.barContainer}>
          <div className={styles.bar} style={barStyle} />
        </div>
      )}
    </div>
  );
}

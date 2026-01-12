import { useEffect, useMemo, useRef, useState } from "react";
import { searchPlanets } from "../api/api";
import type { Planet } from "../types/apiResponse";
import { PlanetCard } from "../components/PlanetCard";
import { useAuth } from "../auth/useAuth";
import style from "./SearchPage.module.css";
import { PlanetDetails } from "../components/PlanetDetails";
import { Modal } from "../components/Modal";
import { useRateLimiter } from "../hooks/useRateLimiter";
import { useDebounce } from "../hooks/useDebounce";

export default function SearchPage() {
  const { user, logout } = useAuth();

  const isLuke = user?.name === 'Luke Skywalker';

  const { canSearch, registerSearch, remaining } =
  useRateLimiter(isLuke)

  const [allPlanets, setAllPlanets] = useState<Planet[]>([]);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);
  const [selected, setSelected] = useState<Planet | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const lastCountedQueryRef = useRef<string | null>(null)

  useEffect(() => {
    searchPlanets("")
      .then((data) => {
        setAllPlanets(data);
      })
      .catch(() => {
        setError("Failed to load planets");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

   const isRateLimited =
    !!debouncedQuery && !canSearch();

    useEffect(() => {
    if (!debouncedQuery) return;
    if (isRateLimited) return;

     if (lastCountedQueryRef.current === debouncedQuery) {
    return;
  }

    registerSearch();
    lastCountedQueryRef.current = debouncedQuery;
  }, [debouncedQuery, isRateLimited, registerSearch]);

  const filteredPlanets = useMemo(() => {
    if (!debouncedQuery || isRateLimited) return [];

    const q = debouncedQuery.toLowerCase();
    return allPlanets.filter((p) =>
      p.name.toLowerCase().includes(q)
    );
  }, [debouncedQuery, allPlanets, isRateLimited]);

  return (
    <div className={style.container}>
      <div className={style.searchWrapper}>
        <header className={style.header}>
          <h2>Planet Search</h2>
          <span className={style.userInfo}>
            <span>
            Hello, {user?.name}
          </span>
          <span role="button" onClick={logout} style={{ cursor: "pointer" }}>
            Logout
          </span>
          </span>
          
        </header>

        <input
          className={style.seachInput}
          type="text"
          placeholder="Search planets..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

         {!isLuke && (
        <p>
          Remaining searches: {remaining}
        </p>
      )}

      {isRateLimited && (
        <p style={{ color: 'red' }}>
          Search limit exceeded (15 per minute)
        </p>
      )}

        {loading && <p>Loading planets...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>
      <div className={style.planetsGrid}>
        {filteredPlanets.map((planet) => (
          <PlanetCard
            key={planet.url}
            planet={planet}
            onClick={() => setSelected(planet)}
          />
        ))}
      </div>

      {selected && (
        <Modal onClose={() => setSelected(null)}>
          <PlanetDetails planet={selected} />
        </Modal>
      )}
    </div>
  );
}

import PokemonCard from "./PokemonCard";
import { useEffect, useState } from "react";

export function PokemonList() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // 1. L'URL vient du .env
    fetch(`${import.meta.env.VITE_API_URL}/pokemon?limit=151`)
      .then((response) => {
        // 3. Un 404 n'est pas une erreur pour fetch : on la lève nous-mêmes
        if (!response.ok) throw new Error("Erreur " + response.status);
        return response.json();
      })
      // 2. On ne garde que le tableau qui est dans data.results
      .then((data) => setPokemons(data.results))
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Chargement…</p>;
  if (error) return <p>Erreur de chargement</p>;

  return (
    <div className="grid">
      {pokemons.map((pokemon) => {
        const id = Number(pokemon.url.split("/").filter(Boolean).pop());
        return <PokemonCard key={id} id={id} name={pokemon.name} />;
      })}
    </div>
  );
}

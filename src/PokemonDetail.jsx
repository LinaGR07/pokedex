import { createElement, useEffect, useState } from "react";
import { useParams, NavLink } from "react-router";

export function PokemonDetail() {
  const { name } = useParams(); // "ivysaur" si l'adresse est /pokemon/ivysaur
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch(`${import.meta.env.VITE_API_URL}/pokemon/${name}`)
      .then((res) => {
        if (res.status === 404) throw new Error("introuvable");
        if (!res.ok) throw new Error("Erreur " + res.status);
        return res.json();
      })
      .then(setPokemon)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [name]); // on recharge quand le nom change

  if (loading) return <p>Chargement…</p>;
  if (error?.message === "introuvable") return <p>Ce Pokémon n'existe pas.</p>;
  if (error) return <p>Erreur de chargement</p>;

  const image = pokemon.sprites.other["official-artwork"].front_default;
  return (
    <div>
      <NavLink to="/">← Retour à la liste</NavLink>
      {createElement("img", { src: image, alt: pokemon.name, width: 250 })}
      <h2>
        #{String(pokemon.id).padStart(3, "0")} {pokemon.name}
      </h2>
      <p>Types : {pokemon.types.map((t) => t.type.name).join(", ")}</p>
      <p>Taille : {pokemon.height / 10} m</p>
      <p>Poids : {pokemon.weight / 10} kg</p>
      <ul>
        {pokemon.stats.map((s) => (
          <li key={s.stat.name}>
            {s.stat.name} : {s.base_stat}
          </li>
        ))}
      </ul>
    </div>
  );
}

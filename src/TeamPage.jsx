import PokemonCard from "./PokemonCard";
import { useTeamStore } from "./teamStore";

export function TeamPage() {
  const team = useTeamStore((state) => state.team);
  const remove = useTeamStore((state) => state.remove);

  if (team.length === 0) {
    return <p>Ton équipe est vide. Ajoute des Pokémon depuis leur page.</p>;
  }

  return (
    <div className="grid">
      {team.map((p) => (
        <div key={p.id}>
          <PokemonCard id={p.id} name={p.name} />
          <button onClick={() => remove(p.id)}>Retirer</button>
        </div>
      ))}
    </div>
  );
}
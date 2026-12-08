import { createElement } from "react";

export default function PokemonCard({ id, name }) {
  const num = "#" + String(id).padStart(3, "0");
  const nom = name.charAt(0).toUpperCase() + name.slice(1);
  const url = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
  return (
    <div className="card">
      {createElement("img", { src: url, alt: nom })}
      <p>
        {num} {nom}
      </p>
    </div>
  );
}

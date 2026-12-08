import { createElement } from "react";
import { NavLink } from "react-router";

export default function PokemonCard({ id, name }) {
  const num = "#" + String(id).padStart(3, "0");
  const nom = name.charAt(0).toUpperCase() + name.slice(1);
  const url = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
  return (
    <NavLink to={`/pokemon/${name}`} className="card">
      {createElement("img", { src: url, alt: nom })}
      <p>
        {num} {nom}
      </p>
    </NavLink>
  );
}

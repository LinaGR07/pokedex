import { Routes, Route, NavLink } from "react-router";
import { PokemonList } from "./PokemonList";
import { PokemonDetail } from "./PokemonDetail";

export default function App() {
  return (
    <>
      <NavLink to="/">
        <h1>Pokédex</h1>
      </NavLink>
      <Routes>
        <Route path="/" element={<PokemonList />} />
        <Route path="/pokemon/:name" element={<PokemonDetail />} />
        <Route path="*" element={<p>Page introuvable</p>} />
      </Routes>
    </>
  );
}

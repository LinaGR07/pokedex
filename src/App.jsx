import { Routes, Route, NavLink } from "react-router";
import { PokemonList } from "./PokemonList";
import { PokemonDetail } from "./PokemonDetail";
import { TeamPage } from "./TeamPage";
import { useTeamStore } from "./teamStore";

function Header() {
  const count = useTeamStore((state) => state.team.length);
  return (
    <nav>
      <NavLink to="/">
        <h1>Pokédex</h1>
      </NavLink>
      <NavLink to="/equipe">Mon équipe ({count}/6)</NavLink>
    </nav>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<PokemonList />} />
        <Route path="/pokemon/:name" element={<PokemonDetail />} />
        <Route path="/equipe" element={<TeamPage />} />
        <Route path="*" element={<p>Page introuvable</p>} />
      </Routes>
    </>
  );
}
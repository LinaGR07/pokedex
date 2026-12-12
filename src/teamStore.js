import { create } from "zustand";

export const useTeamStore = create((set) => ({
  team: [],

  add: (pokemon) =>
    set((state) => {
      if (state.team.length >= 6) return state;
      if (state.team.some((p) => p.id === pokemon.id)) return state;
      return { team: [...state.team, pokemon] };
    }),

  remove: (id) =>
    set((state) => ({ team: state.team.filter((p) => p.id !== id) })),
}));
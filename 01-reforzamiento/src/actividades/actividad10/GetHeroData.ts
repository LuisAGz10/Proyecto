
import { heroes } from "./data/heroes.data";
import type { Hero } from "./interfaces-renumeraciones";
import { Owner } from "./interfaces-renumeraciones";

// Buscar héroe por ID
export const getHeroeByID = (id: number): Hero | undefined => {
  const hero = heroes.find((hero) => hero.id === id);
  return hero ? { ...hero, owner: hero.owner as Owner } : undefined;
};

export const getHeroeByOwner = (owner: Owner): Hero[] => {
  return heroes
    .filter((hero) => hero.owner === owner)
    .map((hero) => ({ ...hero, owner: hero.owner as Owner }));
};


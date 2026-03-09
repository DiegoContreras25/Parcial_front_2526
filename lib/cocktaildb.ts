import type { Cocktail, CocktailDbResponse } from "@/types/cocktail";

export async function searchCocktails(query: string): Promise<Cocktail[]> {
  const url = `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${encodeURIComponent(
    query
  )}`;

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`TheCocktailDB HTTP ${res.status}`);

  const data = (await res.json()) as CocktailDbResponse;
  return data.drinks ?? [];
}

export async function searchCocktailsRandom(): Promise<Cocktail[]> {
  const url = `https://www.thecocktaildb.com/api/json/v1/1/random.php`;

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`TheCocktailDB HTTP ${res.status}`);

  const data = (await res.json()) as CocktailDbResponse;
  return data.drinks ?? [];
}

export async function searchCocktailsbyId(id: string): Promise<Cocktail[]> {
  const url = `https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${encodeURIComponent(
    id
  )}`;

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`TheCocktailDB HTTP ${res.status}`);

  const data = (await res.json()) as CocktailDbResponse;
  return data.drinks ?? [];
}

export function filterByName(drinks: Cocktail[], name: string): Cocktail[] {
  const n = name.trim().toLowerCase();
  if (!n) return drinks;
  return drinks.filter((d) => (d.strDrink ?? "").toLowerCase().includes(n));
}
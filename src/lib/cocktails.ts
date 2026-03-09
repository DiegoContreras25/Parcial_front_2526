// lib/cocktails.ts
export type Cocktail = {
  idDrink: string;
  strDrink: string;
  strDrinkThumb: string | null;
  strAlcoholic?: string | null;
  strCategory?: string | null;
};

type CocktailDbResponse = {
  drinks: Cocktail[] | null;
};

export async function searchCocktails(query: string): Promise<Cocktail[]> {
  const url = `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`;

  const res = await fetch(url, {
    cache: "no-store",
  });

  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  const data = (await res.json()) as CocktailDbResponse;
  return data.drinks ?? [];
}

export async function searchCocktailsRandom(query: string): Promise<Cocktail[]> {
  const url = `https://www.thecocktaildb.com/api/json/v1/1/random.php?s=${encodeURIComponent(query)}`;

  const res = await fetch(url, {
    cache: "no-store",
  });

  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  const data = (await res.json()) as CocktailDbResponse;
  return data.drinks ?? [];
}

export async function searchCocktailsbyId(query: string): Promise<Cocktail[]> {
  const url = `https://www.thecocktaildb.com/api/json/v1/1/lookup.php?s=${encodeURIComponent(query)}`;

  const res = await fetch(url, {
    cache: "no-store",
  });

  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  const data = (await res.json()) as CocktailDbResponse;
  return data.drinks ?? [];
}


export function filterByName(drinks: Cocktail[], name: string): Cocktail[] {
  const n = name.trim().toLowerCase();
  if (!n) return drinks;

  return drinks.filter(d =>
    (d.strDrink ?? "").toLowerCase().includes(n)
  );
}
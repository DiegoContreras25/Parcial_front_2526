export type Cocktail = {
  idDrink: string;
  strDrink: string;
  strDrinkThumb: string | null;

  strAlcoholic?: string | null;
  strCategory?: string | null;
};

export type CocktailDbResponse = {
  drinks: Cocktail[] | null;
};


import { NextResponse } from "next/server";
import {
  searchCocktails,
  searchCocktailsRandom,
  searchCocktailsbyId,
} from "@/lib/cocktaildb";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const query = (searchParams.get("query") ?? "").trim();
  const id = (searchParams.get("id") ?? "").trim();
  const random = (searchParams.get("random") ?? "").trim();

  try {
    
    if (random === "1" || random === "true") {
      const drinks = await searchCocktailsRandom();
      return NextResponse.json({ drinks });
    }

    
    if (id) {
      if (!/^\d+$/.test(id)) {
        return NextResponse.json(
          { drinks: [], error: "Invalid id. Must be numeric." },
          { status: 400 }
        );
      }

      const drinks = await searchCocktailsbyId(id);
      return NextResponse.json({ drinks });
    }

    
    if (query) {
      const drinks = await searchCocktails(query);
      return NextResponse.json({ drinks });
    }

    
    return NextResponse.json(
      { drinks: [], error: "Missing params. Use ?query=, ?id= or ?random=1" },
      { status: 400 }
    );
  } catch (e) {
    return NextResponse.json(
      { drinks: [], error: "Failed to fetch cocktails" },
      { status: 500 }
    );
  }
}
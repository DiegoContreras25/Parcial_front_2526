"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import type { Cocktail } from "@/types/cocktail";
import { filterByName } from "@/lib/cocktaildb";

export default function CocktailSearch() {
  const [inputQuery, setInputQuery] = useState("");
  const [filter, setFilter] = useState("");

  const [drinks, setDrinks] = useState<Cocktail[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [selected, setSelected] = useState<Cocktail | null>(null);
  const [error, setError] = useState<string>("");

  const filtered = useMemo(() => filterByName(drinks, filter), [drinks, filter]);

  async function handleSearch() {
    const q = inputQuery.trim();
    setError("");

    if (!q) {
      setDrinks([]);
      setSelected(null);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/cocktails?query=${encodeURIComponent(q)}`);
      const data = (await res.json()) as { drinks: Cocktail[]; error?: string };

      if (!res.ok) throw new Error(data.error || "Failed to fetch cocktails");

      setDrinks(data.drinks ?? []);
      setSelected(null);
    } catch (e) {
      setDrinks([]);
      setSelected(null);
      setError("No se pudieron cargar los cócteles. Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  async function handleRandom() {
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`/api/cocktails?random=1`);
      const data = (await res.json()) as { drinks: Cocktail[]; error?: string };

      if (!res.ok) throw new Error(data.error || "Failed to fetch random cocktail");

      const list = data.drinks ?? [];
      setDrinks(list);
      setSelected(list[0] ?? null);
    } catch (e) {
      setDrinks([]);
      setSelected(null);
      setError("No se pudo cargar un cóctel aleatorio. Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSelect(drink: Cocktail) {
    setError("");
    setSelected(drink);

    
    setLoadingDetail(true);
    try {
      const res = await fetch(`/api/cocktails?id=${encodeURIComponent(drink.idDrink)}`);
      const data = (await res.json()) as { drinks: Cocktail[]; error?: string };

      if (!res.ok) throw new Error(data.error || "Failed to fetch cocktail by id");

      const detailed = data.drinks?.[0] ?? drink;
      setSelected(detailed);
    } catch (e) {
      
      setError("No se pudo cargar el detalle del cóctel (ID).");
    } finally {
      setLoadingDetail(false);
    }
  }

  function handleClear() {
    setInputQuery("");
    setFilter("");
    setDrinks([]);
    setSelected(null);
    setError("");
  }

  const styles = {
    toolbar: {
      display: "grid",
      gap: 10,
      padding: 14,
      border: "1px solid rgba(255,255,255,0.15)",
      borderRadius: 14,
      background: "rgba(255,255,255,0.04)",
      boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
    } as const,
    row: {
      display: "grid",
      gridTemplateColumns: "1fr auto auto 1fr",
      gap: 10,
      alignItems: "center",
    } as const,
    input: {
      width: "100%",
      padding: "12px 12px",
      borderRadius: 12,
      border: "2px solid rgba(255,255,255,0.18)",
      background: "rgba(0,0,0,0.35)",
      color: "white",
      outline: "none",
      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)",
      fontSize: 15,
    } as const,
    hint: {
      fontSize: 12,
      opacity: 0.75,
      marginTop: 2,
    } as const,
    buttonPrimary: {
      padding: "12px 18px",
      borderRadius: 12,
      border: "2px solid rgba(255,255,255,0.35)",
      background: "linear-gradient(135deg, rgba(255,90,0,0.95), rgba(255,0,140,0.9))",
      color: "white",
      fontWeight: 800,
      letterSpacing: 0.3,
      cursor: "pointer",
      boxShadow: "0 10px 24px rgba(255, 0, 140, 0.25)",
      transform: "translateY(0)",
      transition: "transform 120ms ease, box-shadow 120ms ease, opacity 120ms ease",
      whiteSpace: "nowrap",
    } as const,
    buttonSecondary: {
      padding: "12px 14px",
      borderRadius: 12,
      border: "2px solid rgba(255,255,255,0.25)",
      background: "rgba(255,255,255,0.06)",
      color: "white",
      fontWeight: 700,
      cursor: "pointer",
      boxShadow: "0 8px 18px rgba(0,0,0,0.18)",
      transform: "translateY(0)",
      transition: "transform 120ms ease, box-shadow 120ms ease, opacity 120ms ease",
      whiteSpace: "nowrap",
    } as const,
    buttonDisabled: {
      opacity: 0.6,
      cursor: "not-allowed",
      boxShadow: "none",
    } as const,
    layout: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 16,
    } as const,
    list: {
      margin: 0,
      paddingLeft: 16,
      border: "1px solid rgba(255,255,255,0.12)",
      borderRadius: 14,
      background: "rgba(255,255,255,0.03)",
      paddingTop: 12,
      paddingBottom: 12,
      boxShadow: "0 8px 18px rgba(0,0,0,0.18)",
    } as const,
    listBtn: {
      cursor: "pointer",
      background: "transparent",
      border: "none",
      padding: 0,
      textAlign: "left" as const,
      textDecoration: "underline",
      color: "white",
    } as const,
    panel: {
      border: "1px solid rgba(255,255,255,0.12)",
      borderRadius: 14,
      background: "rgba(255,255,255,0.03)",
      padding: 12,
      boxShadow: "0 8px 18px rgba(0,0,0,0.18)",
      minHeight: 120,
    } as const,
    badge: {
      display: "inline-block",
      padding: "4px 8px",
      borderRadius: 999,
      border: "1px solid rgba(255,255,255,0.18)",
      background: "rgba(0,0,0,0.25)",
      fontSize: 12,
      opacity: 0.9,
    } as const,
    error: {
      padding: "10px 12px",
      borderRadius: 12,
      border: "1px solid rgba(255,120,120,0.35)",
      background: "rgba(255, 80, 80, 0.10)",
      color: "rgba(255,240,240,0.95)",
      fontSize: 14,
    } as const,
  };

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSearch();
        }}
        style={styles.toolbar}
      >
        <div style={styles.row}>
          <div>
            <input
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Introduce un cocktail"
              style={styles.input}
              onFocus={(e) => (e.currentTarget.style.border = "2px solid rgba(255,255,255,0.55)")}
              onBlur={(e) => (e.currentTarget.style.border = "2px solid rgba(255,255,255,0.18)")}
            />
            <div style={styles.hint}>Esto llama a la API cuando pulses “Buscar”.</div>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.buttonPrimary,
              ...(loading ? styles.buttonDisabled : {}),
            }}
            onMouseDown={(e) => {
              if (!loading) (e.currentTarget.style.transform = "translateY(1px)");
            }}
            onMouseUp={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
          >
            {loading ? "Buscando…" : " Buscar"}
          </button>

          <button
            type="button"
            disabled={loading}
            onClick={handleRandom}
            style={{
              ...styles.buttonSecondary,
              ...(loading ? styles.buttonDisabled : {}),
            }}
            onMouseDown={(e) => {
              if (!loading) (e.currentTarget.style.transform = "translateY(1px)");
            }}
            onMouseUp={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            title="Traer un cóctel aleatorio"
          >
            Random
          </button>

          <div>
            <input
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filtrar en la lista (local)"
              style={styles.input}
              onFocus={(e) => (e.currentTarget.style.border = "2px solid rgba(255,255,255,0.55)")}
              onBlur={(e) => (e.currentTarget.style.border = "2px solid rgba(255,255,255,0.18)")}
            />
            <div style={styles.hint}>
              No hace peticiones, solo filtra los resultados.{" "}
              <button
                type="button"
                onClick={handleClear}
                style={{
                  marginLeft: 8,
                  ...styles.buttonSecondary,
                  padding: "6px 10px",
                  fontWeight: 700,
                }}
              >
                Limpiar
              </button>
            </div>
          </div>
        </div>

        {error && <div style={styles.error}>{error}</div>}
      </form>

      <div style={styles.layout}>
        <ul style={styles.list}>
          {filtered.map((d) => (
            <li key={d.idDrink} style={{ marginBottom: 10 }}>
              <button type="button" onClick={() => handleSelect(d)} style={styles.listBtn}>
                {d.strDrink}
              </button>
            </li>
          ))}

          {!loading && filtered.length === 0 && (
            <li style={{ opacity: 0.8 }}>No hay resultados. Prueba a buscar algo o pulsa Random.</li>
          )}
        </ul>

        <div style={styles.panel}>
          {!selected ? (
            <p style={{ margin: 0, opacity: 0.85 }}>Haz click en un cóctel para ver su imagen.</p>
          ) : (
            <div style={{ display: "grid", gap: 10 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "baseline", flexWrap: "wrap" }}>
                <h2 style={{ margin: 0 }}>{selected.strDrink}</h2>
                {"strCategory" in selected && (selected as any).strCategory ? (
                  <span style={styles.badge}>{(selected as any).strCategory}</span>
                ) : null}
                {"strAlcoholic" in selected && (selected as any).strAlcoholic ? (
                  <span style={styles.badge}>{(selected as any).strAlcoholic}</span>
                ) : null}
                {loadingDetail && <span style={styles.badge}>Cargando detalle…</span>}
              </div>

              {selected.strDrinkThumb ? (
                <Image
                  src={selected.strDrinkThumb}
                  alt={selected.strDrink}
                  width={420}
                  height={420}
                  style={{ borderRadius: 12, objectFit: "cover" }}
                  priority
                />
              ) : (
                <p style={{ margin: 0 }}>Este cóctel no tiene imagen.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
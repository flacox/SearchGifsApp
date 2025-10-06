import { useRef, useState } from "react";
import { getGifsByQuery } from "../actions/get-gifs-by-query-action";
import type { Gif } from "../interfaces/gif.interface";

// const gifsCache: Record<string, Gif[]> = {};

export default function useGifs() {
  const [previousTerms, setPreviousTerms] = useState<string[]>([]);
  const [gifs, setGifs] = useState<Gif[]>([]);

  const gifsCache = useRef<Record<string, Gif[]>>({});

  const handleTermClicked = async (term: string) => {
    if (gifsCache.current[term]) {
      setGifs(gifsCache.current[term]);
      return;
    }

    const gifs = await getGifsByQuery(term);
    setGifs(gifs);
  };

  const handleSearch = async (query: string) => {
    // Convertir el query a minúsculas y eliminar espacios en blanco
    query = query.trim().toLowerCase();

    // Validar que el query no esté vacío
    if (!query) return;

    // Evitar búsquedas duplicadas verificando si el término ya existe en previousTerms ( si existe, no hacer nada )
    if (previousTerms.includes(query)) return;

    // Actualizar previousTerms agregando el nuevo término al inicio y limitando a 8 elementos máximo, es decir no puede ser un arreglo de más de 8.
    const currentTerms = previousTerms.slice(0, 6);
    currentTerms.unshift(query);

    setPreviousTerms(currentTerms);

    const gifs = await getGifsByQuery(query);

    setGifs(gifs);

    gifsCache.current[query] = gifs;
  };
  return { gifs, previousTerms, handleTermClicked, handleSearch };
}

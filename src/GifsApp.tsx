// import { useState } from "react";
import GifList from "./gifs/GifList";
import useGifs from "./gifs/hooks/useGifs";
import PreviousSearches from "./gifs/PreviousSearches";
// import {mockGifs} from './mock-data/gifs.mock';
import CustomHeader from "./shared/components/CustomHeader";
import CustomSearch from "./shared/components/CustomSearch";
// import { getGifsByQuery } from "./gifs/actions/get-gifs-by-query-action";
// import type { Gif } from "./gifs/interfaces/gif.interface";

export const GifsApp = () => {
  const { previousTerms, gifs, handleTermClicked, handleSearch } = useGifs();
  // const [previousTerms, setPreviousTerms] = useState<string[]>([]);
  // const [gifs, setGifs] = useState<Gif[]>([]);

  // const handleTermClicked = (term: string) => {
  //   // console.log(term);
  //   handleSearch(term);
  // };

  // const handleSearch = async (query: string) => {
  //   // Convertir el query a minúsculas y eliminar espacios en blanco
  //   query = query.trim().toLowerCase();

  //   // Validar que el query no esté vacío
  //   if (!query) return;

  //   // Evitar búsquedas duplicadas verificando si el término ya existe en previousTerms ( si existe, no hacer nada )
  //   if (previousTerms.includes(query)) return;

  //   // Actualizar previousTerms agregando el nuevo término al inicio y limitando a 8 elementos máximo, es decir no puede ser un arreglo de más de 8.
  //   const currentTerms = previousTerms.slice(0, 6);
  //   currentTerms.unshift(query);

  //   setPreviousTerms(currentTerms);

  //   const gifs = await getGifsByQuery(query);

  //   setGifs(gifs);
  // };

  return (
    <>
      {/* Header */}
      <CustomHeader
        title="Buscador de Gifs"
        description="Comparte tus Gifs Favoritos"
      />

      {/* Search */}
      <CustomSearch
        placerholder="Busca tu Gif Favorito"
        onQuery={handleSearch}
      />

      {/* Busquedas previas */}
      <PreviousSearches
        searches={previousTerms}
        onLabelClicked={handleTermClicked}
      />

      {/* Gifs */}
      {/* <GifList gifs={mockGifs} /> */}
      <GifList gifs={gifs} />
    </>
  );
};

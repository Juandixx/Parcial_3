import { useContext } from "react";
import { SimpsonsContext } from "../context/SimpsonsContext";

import CharacterCard from "./CharacterCard";

function CharacterList() {

  const {
    characters,
    loading,
    search,
    sortOrder
  } = useContext(SimpsonsContext);

  if (loading) {

    return <h2>Cargando personajes...</h2>;

  }

  const filteredCharacters = [...characters].filter((character) =>

    character.name.toLowerCase().includes(
      search.toLowerCase()
    )

  );

  if (sortOrder === "az") {

    filteredCharacters.sort((a, b) =>
      a.name.localeCompare(b.name)
    );

  }

  if (sortOrder === "za") {

    filteredCharacters.sort((a, b) =>
      b.name.localeCompare(a.name)
    );

  }


  return (

    <div className="cards-container">

      {
        filteredCharacters.map((character) => (

          <CharacterCard
            key={character.id}
            character={character}
          />

        ))
      }

    </div>

  );

}

export default CharacterList;
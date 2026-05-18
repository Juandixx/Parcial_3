import { useContext } from "react";
import { SimpsonsContext } from "../context/SimpsonsContext";

function CharacterCard({ character }) {
  console.log(character);


  const { setSelectedCharacter } = useContext(SimpsonsContext);

  return (

    <div
      className="card"
      onClick={() => setSelectedCharacter(character)}
    >

      <img
        src={
          `https://cdn.thesimpsonsapi.com/500${character.portrait_path}`
        }

        alt={character.name}

        onError={(e) => {

          e.target.src =
            "https://placehold.co/400x500?text=Simpson";

        }}
      />

      <div className="card-content">

        <h2>{character.name}</h2>

        <p>
          <span>Ocupación:</span>
          {" "}
          {character.occupation}
        </p>

        <p>
          <span>Estado:</span>
          {" "}
          {character.status}
        </p>

      </div>
    </div>

  );

}

export default CharacterCard;
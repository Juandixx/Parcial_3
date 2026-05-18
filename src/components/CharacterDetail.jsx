import { useContext } from "react";

import { SimpsonsContext } from "../context/SimpsonsContext";

function CharacterDetail() {

  const {
    selectedCharacter,
    setSelectedCharacter
  } = useContext(SimpsonsContext);

  if (!selectedCharacter) {

    return null;

  }

  return (

    <div
      className="modal-overlay"
      onClick={() => setSelectedCharacter(null)}
    >

      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
      >

        <img
          src={
            `https://cdn.thesimpsonsapi.com/500${selectedCharacter.portrait_path}`
          }

          alt={selectedCharacter.name}

          onError={(e) => {

            e.target.src =
              "https://placehold.co/400x500?text=Simpson";

          }}
        />

        <div className="modal-info">

          <h2>
            {selectedCharacter.name}
          </h2>

          <p>
            <span>Ocupación:</span>
            {" "}
            {
              selectedCharacter.occupation
              || "Desconocida"
            }
          </p>

          <p>
            <span>Estado:</span>
            {" "}
            {
              selectedCharacter.status
              || "Desconocido"
            }
          </p>

          <p>
            <span>Edad:</span>
            {" "}
            {
              selectedCharacter.age
              || "Desconocida"
            }
          </p>

          <p>
            <span>Cumpleaños:</span>
            {" "}
            {
              selectedCharacter.birthdate
              || "Desconocido"
            }
          </p>

          <p>

            <span>Frase:</span>

            {" "}

            {

              selectedCharacter.phrases?.[0]

              || "Este personaje no tiene frase."

            }

          </p>

          <button
            onClick={() => setSelectedCharacter(null)}
          >
            Cerrar
          </button>

        </div>

      </div>

    </div>

  );

}

export default CharacterDetail;
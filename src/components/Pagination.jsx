import { useContext } from "react";
import { SimpsonsContext } from "../context/SimpsonsContext";

function Pagination() {

    const {
        currentPage,
        setCurrentPage,
        totalPages,
        totalCharacters
    } = useContext(SimpsonsContext);
    const nextPage = () => {

        if (currentPage < totalPages) {

            setCurrentPage(currentPage + 1);

        }

    };

    const prevPage = () => {

        if (currentPage > 1) {

            setCurrentPage(currentPage - 1);

        }

    };

    return (

        <div className="pagination">

            <button
                onClick={prevPage}
                disabled={currentPage === 1}
            >
                Anterior
            </button>

            <span>
                Página {currentPage}
                {" | "}
                {totalPages} páginas
            </span>

            <button
                onClick={nextPage}
                disabled={currentPage === totalPages}
            >
                Siguiente
            </button>

            <p>
                Total personajes:
                {" "}
                {totalCharacters}
            </p>

        </div>

    );

}

export default Pagination;
import { useContext } from "react";
import { SimpsonsContext } from "../context/SimpsonsContext";

function Filters() {

  const {
    search,
    setSearch,
    sortOrder,
    setSortOrder
  } = useContext(SimpsonsContext);

  return (

    <div className="filters">

      <input
        type="text"
        placeholder="Buscar personaje..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
      >

        <option value="">
          Ordenar
        </option>

        <option value="az">
          A - Z
        </option>

        <option value="za">
          Z - A
        </option>

      </select>

    </div>

  );

}

export default Filters;
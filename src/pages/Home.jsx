import CharacterList from "../components/CharacterList";
import Filters from "../components/Filters";
import Pagination from "../components/Pagination";
import CharacterDetail from "../components/CharacterDetail";
import Navbar from "../components/Navbar";

function Home() {

  return (

    <div>

      <Navbar />

      <Filters />

      <CharacterList />

      <Pagination />

      <CharacterDetail />

    </div>

  );

}

export default Home;
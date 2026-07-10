
import { useState , useEffect } from 'react'
import '../App.css'
import NavBar from '../components/NavBar'
import PokemonCard from '../components/PokemonCard';
import Loader from '../components/Loader';
import SkeletonCard from "../components/SkeletonCard";

function App() {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search , setSearch] = useState("");
  const [isDark , setIsDark] = useState(false);
  const [error , setError] = useState("");
  const [favorites , setFavorites] = useState([]);
  const [selectedType, setSelectedType] = useState("all");
  const [sortBy, setSortBy] = useState("default");

    useEffect(() => {
        async function fetchPokemon() {
             try {
        const response = await fetch(
            "https://pokeapi.co/api/v2/pokemon?limit=20"
        );

        if (!response.ok) {
            throw new Error("Something went wrong");
        }

        const data = await response.json();

        

        setPokemon(data.results);

        console.log(data);
    } catch (error) {
        setError(error.message);
    }
    finally{
      setLoading(false)
    }
        }

        fetchPokemon();
    }, []);

    useEffect(() => {
  async function fetchByType() {
    let url;

    if (selectedType === "all") {
      url = "https://pokeapi.co/api/v2/pokemon?limit=20";

      const response = await fetch(url);
      const data = await response.json();
      setPokemon(data.results);
    } else {
      url = `https://pokeapi.co/api/v2/type/${selectedType}`;

      const response = await fetch(url);
      const data = await response.json();

      const pokemonList = data.pokemon.map((item) => item.pokemon);

      setPokemon(pokemonList);
    }
  }

  fetchByType();
}, [selectedType]); 


// Load favorites
useEffect(() => {
  const storedFavorites =
    JSON.parse(localStorage.getItem("favorites")) || [];

  setFavorites(storedFavorites);
}, []);

// Save favorites
useEffect(() => {
  localStorage.setItem(
    "favorites",
    JSON.stringify(favorites)
  );
}, [favorites]);
     const filteredPokemon = pokemon.filter((item) =>
  item.name.toLowerCase().includes(search.toLowerCase())
);
const sortedPokemon = [...filteredPokemon];

if (sortBy === "az") {
  sortedPokemon.sort((a, b) =>
    a.name.localeCompare(b.name)
  );
}

if (sortBy === "za") {
  sortedPokemon.sort((a, b) =>
    b.name.localeCompare(a.name)
  );
}


   if (loading) {
  return(
     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
      {Array.from({ length: 8 }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
}

if (error) {
  return (
    <h1>❌ {error}</h1>
  );
}



  return (
    <>
    <div
  className={
    isDark
      ? "bg-gray-900 text-white min-h-screen"
      : "bg-white text-black min-h-screen"
  }
>
   <NavBar
     search={search}
     setSearch={setSearch}
       isDark={isDark}
  setIsDark={setIsDark}
  selectedType={selectedType}
  setSelectedType={setSelectedType}
  sortBy={sortBy}
setSortBy={setSortBy} />
  <p>Favorites: {favorites.length}</p>

    

     <div className="grid
grid-cols-1
sm:grid-cols-2
md:grid-cols-3
lg:grid-cols-4
gap-6
p-4
sm:p-6
md:p-8
lg:p-10   ">
   {sortedPokemon.map((item) => (
  <PokemonCard
    key={item.name}
    pokemon={item}
    favorites={favorites}
    setFavorites={setFavorites}
  />
))}
  </div>


</div>
   
     
    </>
  )
}

export default App

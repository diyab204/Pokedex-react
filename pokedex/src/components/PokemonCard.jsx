import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function PokemonCard({ pokemon , favorites , setFavorites}) {

    const [details ,  setDetails] = useState(null);

    useEffect(() => {
        async function fetchDetails() {
             const response = await fetch(pokemon.url);
      const data = await response.json();
      setDetails(data);
            
        }

    fetchDetails();
  }, [pokemon.url]);
  if (!details) {
    return <p>Loading...</p>;
  }
  return (
    
    <div className=" group border p-4 rounded-lg w-full
max-w-sm
mx-auto  
transition-all
duration-300
hover:scale-105
hover:shadow-2xl
hover:-translate-y-2
cursor-pointer">
        <Link to={`/pokemon/${pokemon.name}`} 
          className="block border-2 border-violet-500 rounded-lg">
      <img className="w-40
h-40
sm:w-52
sm:h-52
md:w-64
md:h-64
mx-auto
transition-transform
duration-300
group-hover:scale-110"
        src={details.sprites.front_default}
        alt={details.name}
      />
      </Link>
      

      <h2>{details.name}</h2>
     

      <p>Height: {details.height}</p>

      <p>Weight: {details.weight}</p>

      <p>Type: {details.types[0].type.name}</p>
      
      <button
  onClick={() => {
    if (favorites.includes(pokemon.name)) {
      // Remove from favorites
      setFavorites(
        favorites.filter((item) => item !== pokemon.name)
      );
    } else {
      // Add to favorites
      setFavorites([...favorites, pokemon.name]);
    }
  }}
>
  {favorites.includes(pokemon.name) ? "❤️" : "🤍"}
</button>
    </div>
   
  );
}
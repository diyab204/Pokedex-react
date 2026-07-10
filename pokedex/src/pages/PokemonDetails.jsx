



import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function PokemonDetails() {
  const { name } = useParams();
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
  async function fetchPokemon() {
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${name}`
    );

    const data = await response.json();

    setPokemon(data);
  }

  fetchPokemon();
}, [name]);

if (!pokemon) {
  return <h1>Loading...</h1>;
}

 return (

   <>
    <div className="p-4 flex
flex-col
lg:flex-col
gap-10
items-center ">
      <Link to="/" className="text-blue-500">
        ← Back
      </Link>

      

      <img
  src={pokemon.sprites.other["official-artwork"].front_default}
  alt={pokemon.name}
  className="w-64 h-64 mx-auto"
/>

      <h1 className="text-3xl font-bold capitalize">
        {pokemon.name}
      </h1>
      <h2 className="text-2xl font-bold">
    #{pokemon.id}
</h2>

      <p>Height: {pokemon.height}</p>
      <p>Weight: {pokemon.weight}</p>

      <h2 className="text-xl font-bold mt-4">Types</h2>

      {pokemon.types.map((item) => (
        <p key={item.type.name}>
          {item.type.name}
        </p>
      ))}

      <h2 className="text-xl font-bold mt-4">Abilities</h2>

      {pokemon.abilities.map((ability) => (
        <p key={ability.ability.name}>
          {ability.ability.name}
        </p>
      ))}

      <h2 className="text-xl font-bold mt-4">Stats</h2>

      {pokemon.stats.map((stat) => (
        <p key={stat.stat.name}>
          {stat.stat.name}: {stat.base_stat}
        </p>
      ))}
    </div>

   </>
 );
}
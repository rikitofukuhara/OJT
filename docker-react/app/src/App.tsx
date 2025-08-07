import React, { useEffect, useState } from 'react';
interface Pokemon {
  name: string;
  imageUrl: string;
  types : string[];
  weight: number;
  height: number;
  flavorText: string;
}
const getPokemonId = (url: string): string => {
  const parts = url.split('/').filter(Boolean);
  return parts[parts.length - 1];
}
const getPokemonImageUrl = (id: string): string =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
function App() {
  const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null);
useEffect(() => {
  const fetchPokemonData = async () => {
  const res = await fetch ("https://pokeapi.co/api/v2/pokemon?limit=20");
  const data = await res.json();

  const detailedData = await Promise.all(
  data.results.map(async (pokemon: { name:string; url: string }) => {
  const id = getPokemonId(pokemon.url);
        const speciesRes = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`);
        const speciesData = await speciesRes.json();

        const japaneseName = speciesData.names.find(
          (entry: any) => entry.language.name ==="ja"
        )?.name || pokemon.name; 

        const detailRes = await fetch (`https://pokeapi.co/api/v2/pokemon/${id}`);
        const detailData = await detailRes.json();
        const types = detailData.types.map((t: any) => t.type.name);
        const weight = detailData.weight / 10;
        const height = detailData.height / 10;
        const flavorEntry =
          speciesData.flavor_text_entries.find((e: any) => e.language.name === "ja") ??
          speciesData.flavor_text_entries.find((e: any) => e.language.name === "en");
        const flavorText =
          flavorEntry?.flavor_text.replace(/\n|\f/g, " ") ?? "説明が見つかりません";

        // ← ここでちゃんと中身を確認できる！
        console.log(`${japaneseName} の説明:`, flavorText);

        return {
          name: japaneseName,
          imageUrl: getPokemonImageUrl(id),
          types : types,
          weight : weight,
          height,
          flavorText,
        };
      })
    );
    setPokemonList(detailedData);
};
    fetchPokemonData();
},
[]);

  return (
    <div className="App">
      <h1>ポケモン一覧</h1>
    <ul style= {{ listStyle: 'none', padding: 0 }}>
      {pokemonList.map((pokemon) =>  {
        return (
          <li key={pokemon.name} 
          onClick={() => setSelectedPokemon(pokemon)}

          style={{cursor: 'pointer',marginBottom: '20px'}}>
            <img src={pokemon.imageUrl} alt={pokemon.name} />
            <p>{pokemon.name}</p>
          </li>
        );
      
    })}
    </ul>
    {selectedPokemon && (
      <div style={{ marginTop: '40px',borderTop: '1px solid #ccc', paddingTop: '20px'}}>
        <h2>詳細情報</h2>
        <img src={selectedPokemon.imageUrl} alt={selectedPokemon.name} />
        <p>名前: {selectedPokemon.name}</p>
        <p>タイプ: {selectedPokemon.types.join(', ')}</p>
        <p>重さ: {selectedPokemon.weight} kg</p>
        <p>高さ: {selectedPokemon.height} m</p>
        <p>説明: {selectedPokemon.flavorText ||"説明がありません"}</p>
        </div>
    )
    }
    </div>
  );
}


export default App;

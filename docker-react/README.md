ディレクトリ構造

docker-react/ 
--app/          #Reactアプリケーションが作成されるディレクトリ
  --public/
  --src/
  --package.json
  --package-lock.json
  --gitigore
  --README.md

--docker/
   --Dockerfile     #Dockerfileを配達するディレクトリ
--docker-compose.yml    #Docker Composeファイル


API - アプリやWebサービスと会話するための窓口
      リクエストとレスポンスの仲介役を行わないといけない
      fetch("https://pokeapi.co/api/v2/pokemon?limit=20") =>ポケモンの一覧が欲しいということを伝えてる
JSON - APIがくれるデータの形

useEffect(() => {
  fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
    .then(res => res.json())
    .then(data => setPokemonList(data.results))
}, []);
ポケモンのリストを20件取得して、pokemonlistに入れている
この時点では、ポケモンの日本語も画像URLも含まれていない


useEffect(() => {
  fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
  .then(res => res.json())
  .then(data => setPokemonList(data.results))
},
[]);
//　画面が表示されたときに一度だけAPIを叩く。データが入手できたらsetPokemonListに保存する。
  return (
    <div className="App">
      <h1>ポケモン一覧</h1>
    <ul style= {{ listStyle: 'none', padding: 0 }}>
      {pokemonList.map((pokemon) =>  {
        const id = getPokemonId(pokemon.url);
        const imageUrl = getPokemonImageUrl(id);

        return (
          <li key={pokemon.name} style={{marginBottom: '20px'}}>
            <img src={imageUrl} alt={pokemon.name} />
            <p>{pokemon.name}</p>
          </li>
        );
      
    })}
{/* map()の中で、画像と名前を表示する。 */}
    </ul>
{/* 保存された一覧を.map()で回して、名前をliタグで出す。 */}
    </div>
  );
}


const [selectedPokemon, setSelectedPokemon] =useState<Pokemon | null>(null);
selectedPokemon:選択されたポケモンを記憶する変数
setselectedPokemon:ポケモンがクリックされたときに、この変数にセットする関数
null:最初は何も選ばれてない状態を示す

style={{ cursor: 'pointer' }}
カーソルをマウスにしたとき、クリックできるようにする
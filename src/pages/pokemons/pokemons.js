import { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { typeColors } from "../colors";
import axios from "axios";

export default function Pokemons() {
  const navigate = useNavigate();
  const [sortOrder, setSortOrder] = useState("asc");
  const [search, setSearch] = useState("");
  const [pokemons, setPokemons] = useState([]);
  const [listInfo, setListInfo] = useState({ next: null, previous: null });

  const getPokemonsList = async (url) => {
    try {
      const res = await axios.get(url);
      const data = res.data;
      setListInfo({ next: data.next, previous: data.previous });

      const detailed = await Promise.all(
        data.results.map(async (p) => {
          const detail = await axios.get(p.url);
          return detail.data;
        })
      );

      setPokemons(detailed);
    } catch (error) {
      console.error("Error fetching pokemons:", error);
    }
  };

  const handleClick = (id) => {
    navigate(`/about/${id}`);
  };

  useEffect(() => {
    getPokemonsList("https://pokeapi.co/api/v2/pokemon");
  }, []);

  return (
    <>
      <div>
        <h1>Pokemons</h1>
        <div style={{ marginBottom: "1rem" }}>
          <input
            type="text"
            placeholder="Search Pokemon..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button
          onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
          style={{ marginLeft: "10px" }}
        >
          Sort {sortOrder === "asc" ? "↓" : "↑"}
        </button>
      </div>
      <ul style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1rem" }}>
        {pokemons.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
          .sort((a, b) =>
            sortOrder === "asc"
              ? a.name.localeCompare(b.name)
              : b.name.localeCompare(a.name)
          )
          .map((p) => (
          <li
            key={p.id}
            onClick={() => handleClick(p.id)}
            style={{ backgroundColor: typeColors[p.types[0].type.name] || "#eee" }}
            >
            <h2>{p.name}</h2>
            <ul>
              {p.types.map((t) => (
                <li key={t.type.name}>{t.type.name}</li>
              ))}
            </ul>
            <img
              src={p.sprites.other.home.front_default || p.sprites.front_default}
              alt={p.name}
              style={{ width: "120px", height: "120px" }}
            />
          </li>
        ))}
      </ul>

      <div style={{ marginTop: "2rem", textAlign: "center" }}>
        <button
          disabled={!listInfo.previous}
          onClick={() => listInfo.previous && getPokemonsList(listInfo.previous)}
        >
            Prev
        </button>
        <button
          disabled={!listInfo.next}
          onClick={() => listInfo.next && getPokemonsList(listInfo.next)}
          style={{ marginLeft: "10px" }}
        >
            Next
        </button>
      </div>
    </>
  );
}
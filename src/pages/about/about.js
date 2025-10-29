import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { typeColors } from "../colors";
import axios from "axios";
import './about.css';

export default function AboutP() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [pokemon, setPokemon] = useState(null);
  const [curComp, setCurComp] = useState(() => About);

  const fetchPokemon = async (id) => {
    try {
      const res = await axios.get(`https://pokeapi.co/api/v2/pokemon/${id}`);
      setPokemon(res.data);
    } catch (error) {
      console.error("Error loading pokemon:", error);
    }
  };

  useEffect(() => {
    fetchPokemon(id);
  }, [id]);

  const hClickInfo = (num) => {
    switch (num) {
      case 0:
        setCurComp(() => About);
        break;
      case 1:
        setCurComp(() => Stats);
        break;
      case 2:
        setCurComp(() => Evolution);
        break;
      case 3:
        setCurComp(() => Moves);
        break;
      default:
        setCurComp(() => About);
    }
  };

  const Component = curComp;

  if (!pokemon) return <h2>Loading...</h2>;

  return (
    <div className="aboutPokemon">
      <div>
        <button onClick={() => navigate(-1)}>← Back</button>
      </div>

      <div className="top" style={{ backgroundColor: typeColors[pokemon.types[0].type.name] || "#eee" }}>
        <div>
          <h1 className="pName">{pokemon.name}</h1>
          <p className="id">#{pokemon.id}</p>
          <div className="Types">
            {pokemon.types.map((t) => t.type.name).join(", ")}
          </div>
        </div>
        <img
          src={pokemon.sprites.other.home.front_default}
          alt={pokemon.name}
          style={{ width: "150px" }}
        />
      </div>

      <div>
        <div className="btns">
          <button onClick={() => hClickInfo(0)}>About</button>
          <button onClick={() => hClickInfo(1)}>Base Stats</button>
          <button onClick={() => hClickInfo(2)}>Evolution</button>
          <button onClick={() => hClickInfo(3)}>Moves</button>
        </div>

        <div className="info-section">
          <Component info={pokemon} />
        </div>
      </div>
    </div>
  );
}

// components
function About({ info }) {
  return (
    <>
      <h3>About</h3>
      <p>Height: {info.height}</p>
      <p>Weight: {info.weight}</p>
      <p>
        Abilities:{" "}
        {info.abilities.map((ab) => ab.ability.name).join(", ")}
      </p>
    </>
  );
}

function Stats({ info }) {
  return (
    <>
      <h3>Base Stats</h3>
      <ul>
        {info.stats.map((s) => (
          <li key={s.stat.name}>
            <label for="statBar">{s.stat.name}</label>
            <progress id="statBar" value={s.base_stat} max="100">{s.base_stat}%</progress>
          </li>
        ))}
      </ul>
    </>
  );
}

function Evolution({ info }) {
  return (
    <>
      <h3>Evolution (API is different)</h3>
      <p>We need a chain from `species.url`.</p>
    </>
  );
}

function Moves({ info }) {
  return (
    <>
      <h3>Moves</h3>
      <ul>
        {info.moves.slice(0, 10).map((m) => (
          <li key={m.move.name}>{m.move.name}</li>
        ))}
      </ul>
    </>
  );
}

import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { typeColors } from "../colors";
import About from "../../components/aboutP";
import Stats from "../../components/statsP";
import Evolution from "../../components/evolutionP";
import Moves from "../../components/moveP";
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
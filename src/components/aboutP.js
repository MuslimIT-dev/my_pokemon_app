export default function About({ info }) {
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
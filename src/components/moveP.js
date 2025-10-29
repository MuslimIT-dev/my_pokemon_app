export default function Moves({ info }) {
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
export default function Stats({ info }) {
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
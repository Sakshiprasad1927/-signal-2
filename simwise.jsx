import data from "../data/signalData.json";

export default function SimWise() {
  const simGroups = {};

  data.forEach((p) => {
    if (!simGroups[p.sim_operator]) simGroups[p.sim_operator] = [];
    simGroups[p.sim_operator].push(p.signal_strength);
  });

  const averages = Object.entries(simGroups).map(([sim, strengths]) => ({
    sim,
    avg: strengths.reduce((a, b) => a + b, 0) / strengths.length,
  }));

  return (
    <div>
      <h2>SIM Wise Strength</h2>
      {averages.map((a) => (
        <p key={a.sim}>
          {a.sim}: {a.avg.toFixed(2)}
        </p>
      ))}
    </div>
  );
}

import data from "../data/signalData.json";

export default function Heatmap() {
  const getColor = (strength) => {
    if (strength > 85) return "green";
    if (strength > 70) return "yellow";
    return "red";
  };

  return (
    <div>
      <h2>Heatmap</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 40px)" }}>
        {data.map((p, index) => (
          <div
            key={index}
            style={{
              width: 40,
              height: 40,
              background: getColor(p.signal_strength),
              border: "1px solid #ccc",
            }}
            title={`Signal: ${p.signal_strength}`}
          ></div>
        ))}
      </div>
    </div>
  );
}

import data from "../data/signalData.json";

export default function BestLocation() {
  const best = data.reduce((max, p) =>
    p.signal_strength > max.signal_strength ? p : max
  );

  return (
    <div>
      <h2>Best Location</h2>
      <p>
        Latitude: {best.lat}  
        <br />
        Longitude: {best.lng}  
        <br />
        Signal: {best.signal_strength}
      </p>
    </div>
  );
}

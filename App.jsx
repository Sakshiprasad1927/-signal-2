import Heatmap from "./components/Heatmap";
import SimWise from "./components/SimWise";
import BestLocation from "./components/BestLocation";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Signal Dashboard</h1>

      <Heatmap />
      <SimWise />
      <BestLocation />
    </div>
  );
}

export default App;

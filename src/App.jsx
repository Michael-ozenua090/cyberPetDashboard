import { useState } from "react";

import "./App.css";

import StatBar from "./StatBar";

export default function App() {

  const [petStats, setPetStats] = useState({
    battery: 100,
    happiness: 50,
    maintenance: 100
  });

  const handlePlay = () => {
      if (petStats.battery == 0) {
        alert("Your cyber-pet is offline! Please charge it before playing.");
        return;
      } 

    setPetStats({


      ...petStats,
      happiness: Math.min(100, petStats.happiness + 5),
      battery: Math.max(0, petStats.battery - 10),
    });
  };

  const handleCharge = () => {

    if(petStats.battery == 100){
      alert("Your cyber-pet is already fully charged!");
      return;
    }
    setPetStats({
      ...petStats,
      battery: Math.min(100, petStats.battery + 10),
      maintenance: Math.max(0, petStats.maintenance - 5) 
    });
  };

  const handleRepair = () => {
    if (petStats.maintenance == 100) {
      alert("Your cyber-pet is already in perfect condition!");
      return;
    }
    setPetStats({
      ...petStats,
      maintenance: Math.min(100, petStats.maintenance + 10),
      happiness: Math.max(0, petStats.happiness - 5)
    });
  };

  return (
    <div className="app-container">

      <div className="dashboard-card">
          <h1>Cyber-Pet Dashboard</h1>

          <p className="status-text">
            Status: {petStats.battery <= 20 ? "OFFLINE (Needs Charging)": "ONLINE"}
          </p>

          <StatBar label="Battery" value={petStats.battery} color="#00d4aa" />
          <StatBar label="Happiness" value={petStats.happiness} color="#f7b731" />
          <StatBar label="Maintenance" value={petStats.maintenance} color="#a371f7" />

          <div className="button-group">
            <button className="btn play-btn" onClick={handlePlay}>
              Play
            </button>
            <button className="btn charge-btn" onClick={handleCharge}>
              Charge
            </button>
            <button className="btn repair-btn" onClick={handleRepair}>
              Repair
            </button>
          </div>
      </div>
    </div>
  );
}
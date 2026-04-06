import React from "react";

const card = {
  border: "1px solid #e5e7eb",
  borderRadius: "10px",
  padding: "16px",
  background: "white",
  boxShadow: "0 2px 6px rgba(0,0,0,0.05)"
};

const section = {
  marginBottom: "16px"
};

const label = {
  fontSize: "12px",
  color: "#666"
};

const value = {
  fontSize: "16px",
  fontWeight: "bold"
};

const ResultsPanel = ({ results }) => {
  if (!results) return null;

  return (
    <div style={{ marginTop: 20 }}>
      <h2 style={{ marginBottom: 16 }}>📊 Results</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "16px"
        }}
      >
        {/* Mass */}
        <div style={card}>
          <h4>⚖️ Mass</h4>
          <div style={section}>
            <div style={label}>Tube</div>
            <div style={value}>
              {results.mass.tubeMass.toFixed(2)} kg
            </div>
          </div>
          <div>
            <div style={label}>Fluid</div>
            <div style={value}>
              {results.mass.fluidMass.toFixed(3)} kg
            </div>
          </div>
        </div>

        {/* Flow */}
        <div style={card}>
          <h4>🌊 Flow</h4>
          <div style={section}>
            <div style={label}>Min</div>
            <div style={value}>
              {results.flow.minFlow.toExponential(2)}
            </div>
          </div>
          <div>
            <div style={label}>Max</div>
            <div style={value}>
              {results.flow.maxFlow.toExponential(2)}
            </div>
          </div>
        </div>

        {/* Drive */}
        <div style={card}>
          <h4>⚙️ Drive</h4>
          <div style={section}>
            <div style={label}>Required Force</div>
            <div style={value}>
              {results.drive.requiredForce.toFixed(2)} N
            </div>
          </div>
          <div>
            <div style={label}>Current</div>
            <div style={value}>
              {results.drive.currentPeak} A
            </div>
          </div>
        </div>

        {/* Driver */}
        <div style={card}>
          <h4>🔌 Driver Coil</h4>
          <div style={section}>
            <div style={label}>Turns</div>
            <div style={value}>
              {Math.round(results.driver.turns)}
            </div>
          </div>
          <div>
            <div style={label}>Active Length</div>
            <div style={value}>
              {results.driver.Lactive.toFixed(2)} m
            </div>
          </div>
        </div>

        {/* Sensor */}
        <div style={card}>
          <h4>📡 Sensor</h4>
          <div style={section}>
            <div style={label}>Voltage</div>
            <div style={value}>
              {(results.sensor.voltage * 1000).toFixed(2)} mV
            </div>
          </div>
          <div>
            <div style={label}>Target</div>
            <div style={value}>
              {results.sensor.target}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsPanel;

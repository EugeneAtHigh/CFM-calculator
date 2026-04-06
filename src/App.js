import React, { useState } from "react";
import InputForm from "./components/InputForm";
import ResultsPanel from "./components/ResultsPanel";
import { useCFMCalculator } from "./hooks/useCFMCalculator";

function App() {
  const [inputs, setInputs] = useState(null);
  const results = useCFMCalculator(inputs);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #eef2ff, #f8fafc)",
        padding: "20px",
        fontFamily: "system-ui, sans-serif"
      }}
    >
      {/* HEADER */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          marginBottom: "20px",
          textAlign: "center"
        }}
      >
        <h1 style={{ marginBottom: "4px" }}>
          ⚙️ CFM Design Calculator
        </h1>
        <p style={{ color: "#555" }}>
          Coriolis Flow Meter first-pass design tool
        </p>
      </div>

      {/* MAIN LAYOUT */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "380px 1fr",
          gap: "20px",
          alignItems: "start"
        }}
      >
        {/* LEFT: INPUT */}
        <div
          style={{
            background: "white",
            borderRadius: "12px",
            padding: "20px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
            position: "sticky",
            top: "20px"
          }}
        >
          <InputForm onCalculate={setInputs} />
        </div>

        {/* RIGHT: RESULTS */}
        <div
          style={{
            background: "white",
            borderRadius: "12px",
            padding: "20px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
            minHeight: "300px"
          }}
        >
          {results ? (
            <ResultsPanel results={results} />
          ) : (
            <div
              style={{
                textAlign: "center",
                color: "#777",
                marginTop: "80px"
              }}
            >
              <h3>📊 No Results Yet</h3>
              <p>Enter parameters and click "Calculate"</p>
            </div>
          )}
        </div>
      </div>

      {/* FOOTER */}
      <div
        style={{
          textAlign: "center",
          marginTop: "40px",
          color: "#999",
          fontSize: "12px"
        }}
      >
        Built for early-stage Coriolis Flow Meter design
      </div>
    </div>
  );
}

export default App;

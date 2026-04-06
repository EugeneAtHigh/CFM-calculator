import React, { useState } from "react";

const sectionStyle = {
  border: "1px solid #e5e7eb",
  borderRadius: "10px",
  padding: "16px",
  marginBottom: "16px",
  background: "#fafafa"
};

const labelStyle = {
  fontSize: "12px",
  color: "#555",
  marginBottom: "4px"
};

const inputStyle = {
  width: "100%",
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  marginBottom: "10px"
};

const InputForm = ({ onCalculate }) => {
  const [form, setForm] = useState({
    material: "SS304",
    outerDiameter: 0.032,
    wallThickness: 0.012,
    totalLength: 0.7,
    minVelocity: 0.5,
    maxVelocity: 3,
    fluidDensity: 1000,
    targetFrequency: 312
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.name === "material"
          ? e.target.value
          : parseFloat(e.target.value)
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onCalculate(form);
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 500 }}>
      <h2 style={{ marginBottom: 16 }}>⚙️ CFM Inputs</h2>

      {/* Geometry */}
      <div style={sectionStyle}>
        <h4>📐 Geometry</h4>

        <div style={labelStyle}>Outer Diameter (m)</div>
        <input
          name="outerDiameter"
          value={form.outerDiameter}
          onChange={handleChange}
          style={inputStyle}
        />

        <div style={labelStyle}>Wall Thickness (m)</div>
        <input
          name="wallThickness"
          value={form.wallThickness}
          onChange={handleChange}
          style={inputStyle}
        />

        <div style={labelStyle}>Total Length (m)</div>
        <input
          name="totalLength"
          value={form.totalLength}
          onChange={handleChange}
          style={inputStyle}
        />
      </div>

      {/* Flow */}
      <div style={sectionStyle}>
        <h4>🌊 Flow</h4>

        <div style={labelStyle}>Min Velocity (m/s)</div>
        <input
          name="minVelocity"
          value={form.minVelocity}
          onChange={handleChange}
          style={inputStyle}
        />

        <div style={labelStyle}>Max Velocity (m/s)</div>
        <input
          name="maxVelocity"
          value={form.maxVelocity}
          onChange={handleChange}
          style={inputStyle}
        />

        <div style={labelStyle}>Fluid Density (kg/m³)</div>
        <input
          name="fluidDensity"
          value={form.fluidDensity}
          onChange={handleChange}
          style={inputStyle}
        />
      </div>

      {/* Dynamics */}
      <div style={sectionStyle}>
        <h4>🎯 Target</h4>

        <div style={labelStyle}>Target Frequency (Hz)</div>
        <input
          name="targetFrequency"
          value={form.targetFrequency}
          onChange={handleChange}
          style={inputStyle}
        />

        <div style={labelStyle}>Material</div>
        <select
          name="material"
          value={form.material}
          onChange={handleChange}
          style={inputStyle}
        >
          <option value="SS304">SS304</option>
        </select>
      </div>

      <button
        type="submit"
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: "8px",
          border: "none",
          background: "#2563eb",
          color: "white",
          fontWeight: "bold",
          cursor: "pointer"
        }}
      >
        Calculate
      </button>
    </form>
  );
};

export default InputForm;

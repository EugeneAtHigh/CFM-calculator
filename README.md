# 📘 CFM Design Calculator (React)

A React-based engineering tool for estimating **Coriolis Flow Meter
(CFM)** design parameters from basic geometric and operating inputs.

## 🚀 Features

-   Input U-tube geometry
-   Material selection (SS304)
-   Flow range calculation
-   Resonant frequency targeting
-   Driver sizing (coil, force, current)
-   Sensor signal estimation

## 🛠️ Tech Stack

-   React (Create React App)
-   JavaScript (ES6)

## 📂 Project Structure

src/ components/ InputForm.js ResultsPanel.js hooks/ useCFMCalculator.js
utils/ physics.js cfmAdvanced.js materialDB.js App.js

## 🧮 How It Works

Geometry → Mass → Flow → Dynamics → Force → Driver → Sensor

## 📥 Inputs

-   Outer Diameter
-   Wall Thickness
-   Total Length
-   Material
-   Flow Velocity
-   Fluid Density
-   Target Frequency

## 📤 Outputs

-   Flow rate
-   Tube & fluid mass
-   Drive force
-   Coil parameters
-   Sensor voltage

## ⚠️ Notes

This tool is for **early-stage design only**. Not suitable for final
manufacturing.

## ▶️ Getting Started

    npx create-react-app cfm-calculator
    cd cfm-calculator
    npm install
    npm start

## 🔮 Future Improvements

-   Replace hard-coded values
-   Add charts
-   Add validation

## 📄 License

MIT

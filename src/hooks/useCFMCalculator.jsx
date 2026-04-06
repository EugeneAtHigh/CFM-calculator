import { materials } from "../utils/materialDB";
import {
  calcInnerDiameter,
} from "../utils/physics";

import {
  calcTubeMetalArea,
  calcBoreArea,
  calcMassPerLength,
  calcTubeMass,
  calcFluidMass,
  calcDriveForce,
  calcForceConstant,
  calcActiveLength,
  calcTurns,
  calcSensorVoltage
} from "../utils/cfmAdvanced";

export const useCFMCalculator = (inputs) => {
  if (!inputs) return null;

  const {
    material,
    outerDiameter,
    wallThickness,
    totalLength,
    minVelocity,
    maxVelocity,
    fluidDensity,
    targetFrequency
  } = inputs;

  const mat = materials[material];

  const ID = calcInnerDiameter(outerDiameter, wallThickness);

  // AREAS
  const metalArea = calcTubeMetalArea(outerDiameter, ID);
  const boreArea = calcBoreArea(ID);

  // MASS
  const massPerLength = calcMassPerLength(mat.density, metalArea);
  const tubeMass = calcTubeMass(massPerLength, totalLength);
  const fluidMass = calcFluidMass(fluidDensity, boreArea, totalLength);

  const effectiveMass = tubeMass + fluidMass;

  // FLOW
  const minFlow = boreArea * minVelocity;
  const maxFlow = boreArea * maxVelocity;

  // FREQUENCY
  const omega = 2 * Math.PI * targetFrequency;

  // ASSUMPTIONS (from your design doc)
  const Q = 50;
  const amplitude = 20e-6; // 20 microns

  const driveForce = calcDriveForce(effectiveMass, omega, amplitude, Q);

  // DRIVER DESIGN
  const desiredForce = 10; // N target
  const currentPeak = 3.3;

  const Kf = calcForceConstant(desiredForce, currentPeak);

  const Bgap = 0.35; // Tesla

  const Lactive = calcActiveLength(Kf, Bgap);

  const lengthPerTurn = 0.02; // 20 mm
  const turns = calcTurns(Lactive, lengthPerTurn);

  // SENSOR
  const velocity = omega * amplitude;

  const sensorVoltage = calcSensorVoltage(0.25, 4, velocity);

  return {
    geometry: {
      ID,
      metalArea,
      boreArea
    },
    mass: {
      tubeMass,
      fluidMass,
      effectiveMass
    },
    flow: {
      minFlow,
      maxFlow
    },
    drive: {
      requiredForce: driveForce,
      designForce: desiredForce,
      currentPeak,
      Kf
    },
    driver: {
      Bgap,
      Lactive,
      turns,
      coilResistance: "~2Ω",
      power: "~10W"
    },
    sensor: {
      voltage: sensorVoltage,
      target: "10–200 mV",
      turns: "800–1200",
      wire: "AWG 38–40"
    }
  };
};

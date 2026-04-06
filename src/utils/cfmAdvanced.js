export const calcTubeMetalArea = (OD, ID) => {
  return (Math.PI / 4) * (OD ** 2 - ID ** 2);
};

export const calcBoreArea = (ID) => {
  return (Math.PI / 4) * ID ** 2;
};

export const calcMassPerLength = (density, metalArea) => {
  return density * metalArea;
};

export const calcTubeMass = (massPerLength, length) => {
  return massPerLength * length;
};

export const calcFluidMass = (fluidDensity, boreArea, length) => {
  return fluidDensity * boreArea * length;
};

// 🎯 DRIVE FORCE
export const calcDriveForce = (mEff, omega, amplitude, Q) => {
  return (mEff * omega ** 2 * amplitude) / Q;
};

// 🎯 FORCE CONSTANT
export const calcForceConstant = (force, current) => {
  return force / current;
};

// 🎯 ACTIVE CONDUCTOR LENGTH
export const calcActiveLength = (Kf, Bgap) => {
  return Kf / Bgap;
};

// 🎯 NUMBER OF TURNS
export const calcTurns = (Lactive, lengthPerTurn) => {
  return Lactive / lengthPerTurn;
};

// 🎯 SENSOR VOLTAGE
export const calcSensorVoltage = (Bgap, Lactive, velocity) => {
  return Bgap * Lactive * velocity;
};
export const calcInnerDiameter = (od, t) => od - 2 * t;

export const calcArea = (od, id) => {
  return (Math.PI / 4) * (od ** 2 - id ** 2);
};

export const calcFlowRate = (area, velocity) => area * velocity;

export const calcTubeVolume = (area, length) => area * length;

export const calcMass = (density, volume) => density * volume;

export const calcMomentOfInertia = (od, id) => {
  return (Math.PI / 64) * (od ** 4 - id ** 4);
};

export const calcStiffness = (E, I, L) => {
  // Simplified beam stiffness
  return (3 * E * I) / (L ** 3);
};

export const calcFrequency = (k, m) => {
  return (1 / (2 * Math.PI)) * Math.sqrt(k / m);
};

export const calcRequiredStiffness = (f, m) => {
  return (2 * Math.PI * f) ** 2 * m;
};

export const calcReynolds = (rho, v, D, mu = 0.001) => {
  return (rho * v * D) / mu;
};

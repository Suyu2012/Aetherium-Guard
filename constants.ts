
import { Debris } from './types';

const ORBIT_TYPES: ('LEO' | 'MEO' | 'GEO')[] = ['LEO', 'MEO', 'GEO'];

const generateDebris = (id: number): Debris => {
  const angle = Math.random() * 2 * Math.PI;
  const radius = 50 + Math.random() * 200;
  const riskScore = Math.floor(Math.random() * 101);
  return {
    id: `DBR-${String(id).padStart(4, '0')}`,
    x: Math.cos(angle) * radius,
    y: Math.sin(angle) * radius,
    size: parseFloat((Math.random() * 10 + 0.1).toFixed(2)), // 0.1m to 10.1m
    velocity: parseFloat((Math.random() * 8 + 7).toFixed(2)), // 7 to 15 km/s
    riskScore: riskScore,
    orbitType: ORBIT_TYPES[riskScore > 80 ? 0 : riskScore > 50 ? 1 : 2],
  };
};

export const INITIAL_DEBRIS_DATA: Debris[] = Array.from({ length: 100 }, (_, i) => generateDebris(i + 1));

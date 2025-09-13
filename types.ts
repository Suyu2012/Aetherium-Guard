
export interface Debris {
  id: string;
  x: number;
  y: number;
  size: number; // diameter in meters
  velocity: number; // km/s
  riskScore: number; // 0-100
  orbitType: 'LEO' | 'MEO' | 'GEO';
}

export interface RemovalPlan {
  riskAnalysis: string;
  removalMethod: string;
  missionJustification: string;
  recommendedVessel: string;
}

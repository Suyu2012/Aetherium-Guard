
import React from 'react';
import { Debris } from '../types';

interface DebrisInfoProps {
  debris: Debris;
}

const getRiskColorClass = (riskScore: number): string => {
  if (riskScore > 80) return 'text-red-500';
  if (riskScore > 50) return 'text-amber-400';
  return 'text-green-500';
};

const InfoItem: React.FC<{ label: string; value: string | number; valueClass?: string }> = ({ label, value, valueClass = '' }) => (
  <div className="flex justify-between items-baseline py-2 border-b border-gray-700">
    <span className="text-gray-400 text-sm">{label}</span>
    <span className={`font-mono text-lg font-bold ${valueClass}`}>{value}</span>
  </div>
);

const DebrisInfo: React.FC<DebrisInfoProps> = ({ debris }) => {
  const riskColor = getRiskColorClass(debris.riskScore);

  return (
    <div className="bg-gray-800 bg-opacity-50 rounded-lg p-4 space-y-4">
      <h3 className="text-xl font-bold font-orbitron text-white text-center tracking-wide">{debris.id}</h3>
      <div className="space-y-2">
        <InfoItem label="Orbit Type" value={debris.orbitType} valueClass="text-cyan-300" />
        <InfoItem label="Size (diameter)" value={`${debris.size} m`} />
        <InfoItem label="Velocity" value={`${debris.velocity} km/s`} />
        <InfoItem label="Risk Score" value={debris.riskScore} valueClass={riskColor} />
      </div>
      
      <div className="pt-4">
        <p className="text-sm text-gray-400 mb-2">Risk Level:</p>
        <div className="w-full bg-gray-700 rounded-full h-2.5">
          <div
            className={`h-2.5 rounded-full transition-all duration-500 ${riskColor.replace('text-','bg-')}`}
            style={{ width: `${debris.riskScore}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default DebrisInfo;

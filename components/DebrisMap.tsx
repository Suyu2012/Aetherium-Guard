
import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Debris } from '../types';

interface DebrisMapProps {
  debrisData: Debris[];
  onSelectDebris: (debris: Debris) => void;
  selectedDebrisId: string | null;
}

const getRiskColor = (riskScore: number): string => {
  if (riskScore > 80) return '#ef4444'; // red-500
  if (riskScore > 50) return '#f59e0b'; // amber-500
  return '#22c55e'; // green-500
};

const CustomTooltip: React.FC<any> = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload as Debris;
    return (
      <div className="bg-gray-800 bg-opacity-90 border border-gray-600 p-3 rounded-md shadow-lg text-sm">
        <p className="font-bold text-cyan-400">{data.id}</p>
        <p>Risk Score: <span style={{ color: getRiskColor(data.riskScore) }}>{data.riskScore}</span></p>
        <p>Size: {data.size}m</p>
        <p>Orbit: {data.orbitType}</p>
      </div>
    );
  }
  return null;
};


const DebrisMap: React.FC<DebrisMapProps> = ({ debrisData, onSelectDebris, selectedDebrisId }) => {
  return (
    <div className="bg-gray-900 bg-opacity-70 border border-cyan-500/30 rounded-lg p-4 h-[60vh] lg:h-full backdrop-blur-sm shadow-2xl">
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart
          margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
        >
          {/* Earth in the center */}
          <circle cx="50%" cy="50%" r="25" fill="#3b82f6" opacity="0.5" />
          <text x="50%" y="50%" textAnchor="middle" dy=".3em" fill="#fff" fontSize="10">Earth</text>
          
          <XAxis type="number" dataKey="x" name="x" hide domain={[-250, 250]}/>
          <YAxis type="number" dataKey="y" name="y" hide domain={[-250, 250]}/>
          <ZAxis type="number" dataKey="size" range={[20, 300]} name="size" unit="m" />
          
          <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3', stroke: 'rgba(107, 114, 128, 0.5)' }} />

          <Scatter name="Debris" data={debrisData} fill="#8884d8" onClick={(data) => onSelectDebris(data)}>
             {debrisData.map((entry) => (
              <Cell 
                key={`cell-${entry.id}`} 
                fill={getRiskColor(entry.riskScore)} 
                stroke={selectedDebrisId === entry.id ? '#06b6d4' : 'transparent'}
                strokeWidth={selectedDebrisId === entry.id ? 2 : 0}
                className="transition-all duration-300 cursor-pointer"
                style={{ filter: selectedDebrisId === entry.id ? 'drop-shadow(0 0 5px #06b6d4)' : 'none' }}
              />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DebrisMap;

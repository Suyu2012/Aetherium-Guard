
import React from 'react';
import { Debris } from '../types';
import DebrisInfo from './DebrisInfo';

interface ControlPanelProps {
  selectedDebris: Debris | null;
  onGeneratePlan: () => void;
  isLoading: boolean;
}

const LoadingSpinner: React.FC = () => (
  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);


const ControlPanel: React.FC<ControlPanelProps> = ({ selectedDebris, onGeneratePlan, isLoading }) => {
  return (
    <div className="bg-gray-900 bg-opacity-70 border border-cyan-500/30 rounded-lg p-6 space-y-6 backdrop-blur-sm shadow-2xl h-full flex flex-col">
      <h2 className="text-2xl font-bold font-orbitron text-cyan-400">MISSION CONTROL</h2>
      
      <div className="flex-grow">
        {selectedDebris ? (
          <DebrisInfo debris={selectedDebris} />
        ) : (
          <div className="text-center text-gray-400 border-2 border-dashed border-gray-600 rounded-lg p-8 h-full flex items-center justify-center">
            <p>Select debris on the orbital map to view details.</p>
          </div>
        )}
      </div>

      <button
        onClick={onGeneratePlan}
        disabled={!selectedDebris || isLoading}
        className="w-full flex justify-center items-center bg-cyan-600 hover:bg-cyan-500 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75 shadow-lg font-orbitron tracking-wider"
      >
        {isLoading ? (
          <>
            <LoadingSpinner />
            GENERATING PLAN...
          </>
        ) : (
          'GENERATE REMOVAL PLAN'
        )}
      </button>
    </div>
  );
};

export default ControlPanel;

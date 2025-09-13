
import React from 'react';
import { RemovalPlan, Debris } from '../types';

interface RemovalPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: RemovalPlan | null;
  isLoading: boolean;
  error: string | null;
  debris: Debris | null;
}

const LoadingState: React.FC = () => (
  <div className="text-center p-8">
    <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-cyan-500 mx-auto mb-4"></div>
    <h3 className="text-xl font-orbitron text-cyan-400 mb-2">Generating Mission Parameters...</h3>
    <p className="text-gray-400">Our AI is analyzing orbital data and calculating removal vectors. Please stand by.</p>
  </div>
);

const ErrorState: React.FC<{ error: string; onClose: () => void }> = ({ error, onClose }) => (
  <div className="text-center p-8">
    <div className="w-16 h-16 text-red-500 mx-auto mb-4">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    </div>
    <h3 className="text-xl font-orbitron text-red-500 mb-2">Transmission Error</h3>
    <p className="text-gray-400 mb-6">{error}</p>
    <button onClick={onClose} className="bg-red-600 hover:bg-red-500 text-white font-bold py-2 px-6 rounded-lg transition duration-300">
      Close
    </button>
  </div>
);

const PlanContent: React.FC<{ plan: RemovalPlan; debris: Debris }> = ({ plan, debris }) => {
    const PlanSection: React.FC<{title: string, children: React.ReactNode}> = ({ title, children }) => (
        <div>
            <h4 className="font-orbitron text-cyan-400 text-lg mb-2 border-b-2 border-cyan-500/30 pb-1">{title}</h4>
            <p className="text-gray-300 text-base leading-relaxed">{children}</p>
        </div>
    );

    return (
        <div className="p-6 md:p-8 space-y-6">
            <h3 className="text-2xl md:text-3xl font-bold font-orbitron text-center text-white">
                REMOVAL PLAN: <span className="text-amber-400">{debris.id}</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <PlanSection title="Risk Analysis">{plan.riskAnalysis}</PlanSection>
                <PlanSection title="Mission Justification">{plan.missionJustification}</PlanSection>
                <PlanSection title="Recommended Method">
                    <span className="font-bold text-lg text-amber-300">{plan.removalMethod}</span>
                </PlanSection>
                <PlanSection title="Recommended Vessel">
                    <span className="font-bold text-lg text-amber-300">{plan.recommendedVessel}</span>
                </PlanSection>
            </div>
        </div>
    );
};


const RemovalPlanModal: React.FC<RemovalPlanModalProps> = ({ isOpen, onClose, plan, isLoading, error, debris }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 backdrop-blur-md">
      <div className="bg-gray-900 border-2 border-cyan-500/50 rounded-lg shadow-2xl w-11/12 md:w-3/4 lg:w-2/3 max-w-4xl max-h-[90vh] flex flex-col transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale">
        <div className="flex-shrink-0 flex justify-between items-center p-4 border-b border-gray-700">
            <h2 className="font-orbitron text-xl text-gray-300">AI Mission Dossier</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
        </div>
        <div className="overflow-y-auto flex-grow">
            {isLoading && <LoadingState />}
            {error && <ErrorState error={error} onClose={onClose} />}
            {plan && debris && <PlanContent plan={plan} debris={debris}/>}
        </div>
      </div>
      <style jsx>{`
        @keyframes fade-in-scale {
          from {
            transform: scale(0.95);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        .animate-fade-in-scale {
          animation: fade-in-scale 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default RemovalPlanModal;

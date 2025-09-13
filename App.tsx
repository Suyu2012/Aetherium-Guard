
import React, { useState, useCallback } from 'react';
import { Debris, RemovalPlan } from './types';
import { INITIAL_DEBRIS_DATA } from './constants';
import { generateRemovalPlan as generatePlan } from './services/geminiService';
import Header from './components/Header';
import DebrisMap from './components/DebrisMap';
import ControlPanel from './components/ControlPanel';
import RemovalPlanModal from './components/RemovalPlanModal';

const App: React.FC = () => {
  const [debrisData, setDebrisData] = useState<Debris[]>(INITIAL_DEBRIS_DATA);
  const [selectedDebris, setSelectedDebris] = useState<Debris | null>(null);
  const [removalPlan, setRemovalPlan] = useState<RemovalPlan | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const handleSelectDebris = (debris: Debris) => {
    setSelectedDebris(debris);
  };

  const handleGeneratePlan = useCallback(async () => {
    if (!selectedDebris) return;

    setIsLoading(true);
    setError(null);
    setRemovalPlan(null);
    setIsModalOpen(true);

    try {
      const plan = await generatePlan(selectedDebris);
      setRemovalPlan(plan);
    } catch (err) {
      setError('Failed to generate removal plan. The AI may be offline or an error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [selectedDebris]);

  const closeModal = () => {
    setIsModalOpen(false);
    setRemovalPlan(null);
    setError(null);
  }

  return (
    <div className="min-h-screen bg-black bg-opacity-80 backdrop-blur-sm" style={{backgroundImage: 'url(https://picsum.photos/seed/space/1920/1080)', backgroundSize: 'cover', backgroundAttachment: 'fixed'}}>
      <div className="min-h-screen bg-gray-900 bg-opacity-80">
        <Header />
        <main className="p-4 md:p-8 flex flex-col lg:flex-row gap-8">
          <div className="lg:w-2/3 xl:w-3/4">
            <DebrisMap
              debrisData={debrisData}
              onSelectDebris={handleSelectDebris}
              selectedDebrisId={selectedDebris?.id}
            />
          </div>
          <div className="lg:w-1/3 xl:w-1/4">
            <ControlPanel
              selectedDebris={selectedDebris}
              onGeneratePlan={handleGeneratePlan}
              isLoading={isLoading}
            />
          </div>
        </main>
        {isModalOpen && (
          <RemovalPlanModal
            isOpen={isModalOpen}
            onClose={closeModal}
            plan={removalPlan}
            isLoading={isLoading}
            error={error}
            debris={selectedDebris}
          />
        )}
      </div>
    </div>
  );
};

export default App;

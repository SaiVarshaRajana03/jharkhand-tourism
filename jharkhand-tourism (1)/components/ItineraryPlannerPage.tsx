
import React, { useState } from 'react';
import { useLocalization } from '../context/LocalizationContext';
import { generateItinerary } from '../services/geminiService';
import type { ItineraryPlan, ItineraryDay } from '../types';

const ItineraryPlannerPage: React.FC = () => {
  const { t, language } = useLocalization();
  const [duration, setDuration] = useState<number>(3);
  const [plan, setPlan] = useState<ItineraryPlan | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGeneratePlan = async () => {
    if (duration < 1 || duration > 14) {
      setError("Please enter a duration between 1 and 14 days.");
      return;
    }
    setLoading(true);
    setError(null);
    setPlan(null);
    try {
      const generatedPlan = await generateItinerary(duration, language);
      setPlan(generatedPlan);
    } catch (err) {
      setError(t('planner_error'));
    } finally {
      setLoading(false);
    }
  };
  
  const DayCard: React.FC<{ dayData: ItineraryDay }> = ({ dayData }) => (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-6 border border-gray-200">
      <div className="bg-emerald-600 text-white p-4">
        <h3 className="text-2xl font-bold">{`${t('planner_day')} ${dayData.day}: ${dayData.title}`}</h3>
      </div>
      <div className="p-6 space-y-4">
        <div>
          <h4 className="font-semibold text-lg text-emerald-800 mb-2">{t('planner_activities')}</h4>
          <p className="text-gray-700 whitespace-pre-line">{dayData.activities}</p>
        </div>
        <div className="border-t pt-4">
          <h4 className="font-semibold text-lg text-emerald-800 mb-2">{t('planner_accommodation')}</h4>
          <p className="text-gray-700">{dayData.accommodation}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">{t('planner_title')}</h2>
          <p className="mt-4 text-lg text-gray-600">{t('planner_desc')}</p>
        </div>

        <div className="mt-12 bg-white p-8 rounded-xl shadow-lg border border-gray-200">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <label htmlFor="duration" className="font-medium text-gray-700 whitespace-nowrap">
              {t('planner_label')}
            </label>
            <input
              type="number"
              id="duration"
              value={duration}
              onChange={(e) => setDuration(parseInt(e.target.value, 10))}
              min="1"
              max="14"
              className="w-full sm:w-auto flex-grow form-input block px-4 py-3 border-gray-300 rounded-lg shadow-sm focus:ring-emerald-500 focus:border-emerald-500"
            />
            <button
              onClick={handleGeneratePlan}
              disabled={loading}
              className="w-full sm:w-auto bg-emerald-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:bg-gray-400 transition-colors duration-300"
            >
              {t('planner_button')}
            </button>
          </div>
          {error && <p className="text-red-500 mt-2 text-center">{error}</p>}
        </div>

        <div className="mt-12">
          {loading && (
            <div className="text-center p-8 bg-white rounded-xl shadow-lg">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto"></div>
              <p className="mt-4 text-gray-700">{t('planner_generating')}</p>
            </div>
          )}
          {plan && plan.itinerary && (
            <div>
              {plan.itinerary.sort((a,b) => a.day - b.day).map(day => (
                <DayCard key={day.day} dayData={day} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ItineraryPlannerPage;

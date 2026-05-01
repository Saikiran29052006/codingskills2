import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import InputPanel from '../components/InputPanel';
import Visualizer from '../components/Visualizer';
import ExplanationPanel from '../components/ExplanationPanel';
import api from '../services/api';

const VisualizerPage = () => {
  const { algorithm } = useParams();
  const navigate = useNavigate();
  const [inputData, setInputData] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentStep, setCurrentStep] = useState(0);

  const algorithmConfig = {
    'activity-selection': {
      name: 'Activity Selection',
      type: 'Greedy',
      endpoint: '/algorithms/greedy/activity-selection',
      inputFields: [
        { name: 'activities', type: 'textarea', label: 'Activities (JSON array)', placeholder: '[{"start": 1, "end": 3, "activity": "A"}, {"start": 2, "end": 5, "activity": "B"}]' }
      ]
    },
    'fractional-knapsack': {
      name: 'Fractional Knapsack',
      type: 'Greedy',
      endpoint: '/algorithms/greedy/fractional-knapsack',
      inputFields: [
        { name: 'items', type: 'textarea', label: 'Items (JSON array)', placeholder: '[{"value": 60, "weight": 10}, {"value": 100, "weight": 20}]' },
        { name: 'capacity', type: 'number', label: 'Knapsack Capacity', placeholder: '50' }
      ]
    },
    'knapsack-01': {
      name: '0/1 Knapsack',
      type: 'Dynamic Programming',
      endpoint: '/algorithms/dp/knapsack-01',
      inputFields: [
        { name: 'items', type: 'textarea', label: 'Items (JSON array)', placeholder: '[{"value": 60, "weight": 10}, {"value": 100, "weight": 20}]' },
        { name: 'capacity', type: 'number', label: 'Knapsack Capacity', placeholder: '50' }
      ]
    },
    lcs: {
      name: 'Longest Common Subsequence',
      type: 'Dynamic Programming',
      endpoint: '/algorithms/dp/lcs',
      inputFields: [
        { name: 'text1', type: 'text', label: 'First String', placeholder: 'ABCBDAB' },
        { name: 'text2', type: 'text', label: 'Second String', placeholder: 'BDCABA' }
      ]
    },
    fibonacci: {
      name: 'Fibonacci Comparison',
      type: 'Dynamic Programming',
      endpoint: '/algorithms/compare/fibonacci',
      inputFields: [
        { name: 'n', type: 'number', label: 'Fibonacci Number (0-30)', placeholder: '10' }
      ]
    }
  };

  const config = algorithmConfig[algorithm];

  if (!config) {
    return (
      <div className="app-shell flex items-center justify-center">
        <div className="card text-center">
          <p className="section-kicker">Missing route</p>
          <h2 className="mb-4 mt-2 text-2xl font-black text-slate-950">Algorithm not found</h2>
          <button onClick={() => navigate('/')} className="btn btn-primary">
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const handleRunAlgorithm = async (data) => {
    setLoading(true);
    setError('');
    setResult(null);
    setCurrentStep(0);

    try {
      const response = await api.post(config.endpoint, data);
      setResult(response.data);
      setInputData(data);
    } catch (requestError) {
      setError(requestError.response?.data?.error || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 py-6">
            <div className="flex flex-wrap items-center gap-4">
              <button onClick={() => navigate('/')} className="btn btn-secondary">
                Back
              </button>
              <div>
                <p className="section-kicker">Visualizer</p>
                <h1 className="text-3xl font-black text-slate-950">{config.name}</h1>
              </div>
              <span className={`rounded-lg px-3 py-2 text-sm font-black ${
                config.type === 'Greedy'
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-sky-100 text-sky-800'
              }`}>
                {config.type}
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <InputPanel config={config} onRun={handleRunAlgorithm} loading={loading} error={error} />
          </div>

          <div className="lg:col-span-2">
            <Visualizer
              algorithm={algorithm}
              result={result}
              inputData={inputData}
              currentStep={currentStep}
              onStepChange={setCurrentStep}
            />
          </div>
        </div>

        {result && (
          <div className="mt-8">
            <ExplanationPanel result={result} currentStep={currentStep} onStepChange={setCurrentStep} />
          </div>
        )}
      </main>
    </div>
  );
};

export default VisualizerPage;

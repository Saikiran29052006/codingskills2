import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import api from '../services/api';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const ComparisonPage = () => {
  const navigate = useNavigate();
  const [n, setN] = useState(10);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCompare = async () => {
    if (n < 0 || n > 30) {
      setError('n must be between 0 and 30');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await api.post('/algorithms/compare/fibonacci', { n });
      setResult(response.data);
    } catch (error) {
      setError(error.response?.data?.error || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const getChartData = () => {
    if (!result) return null;

    return {
      labels: ['Recursion', 'Memoization', 'Tabulation'],
      datasets: [
        {
          label: 'Execution Time (ms)',
          data: [
            result.results.recursion.executionTime,
            result.results.memoization.executionTime,
            result.results.tabulation.executionTime
          ],
          backgroundColor: [
            'rgba(255, 99, 132, 0.6)',
            'rgba(54, 162, 235, 0.6)',
            'rgba(75, 192, 192, 0.6)',
          ],
          borderColor: [
            'rgba(255, 99, 132, 1)',
            'rgba(54, 162, 235, 1)',
            'rgba(75, 192, 192, 1)',
          ],
          borderWidth: 1,
        },
      ],
    };
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: `Fibonacci(${n}) Performance Comparison`,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Execution Time (ms)'
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/')}
                className="text-gray-600 hover:text-gray-900"
              >
                ← Back to Home
              </button>
              <h1 className="text-3xl font-bold text-gray-900">Performance Comparison</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="card mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Fibonacci Algorithm Comparison
            </h2>
            <p className="text-gray-600 mb-6">
              Compare the performance of different approaches to computing Fibonacci numbers:
              naive recursion, memoization, and tabulation.
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fibonacci Number (n)
                </label>
                <input
                  type="number"
                  min="0"
                  max="30"
                  value={n}
                  onChange={(e) => setN(parseInt(e.target.value) || 0)}
                  className="input"
                  placeholder="Enter n (0-30)"
                />
              </div>

              {error && (
                <div className="text-red-600 text-sm">
                  {error}
                </div>
              )}

              <button
                onClick={handleCompare}
                disabled={loading}
                className="btn btn-primary w-full disabled:opacity-50"
              >
                {loading ? 'Running Comparison...' : 'Run Comparison'}
              </button>
            </div>
          </div>

          {result && (
            <div className="space-y-8">
              {/* Chart */}
              <div className="card">
                <Bar data={getChartData()} options={chartOptions} />
              </div>

              {/* Results Table */}
              <div className="card">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Detailed Results
                </h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full table-auto">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="px-4 py-2 text-left">Method</th>
                        <th className="px-4 py-2 text-left">Result</th>
                        <th className="px-4 py-2 text-left">Time (ms)</th>
                        <th className="px-4 py-2 text-left">Complexity</th>
                        <th className="px-4 py-2 text-left">Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="px-4 py-2 font-medium">Recursion</td>
                        <td className="px-4 py-2">{result.results.recursion.result}</td>
                        <td className="px-4 py-2">{result.results.recursion.executionTime.toFixed(4)}</td>
                        <td className="px-4 py-2">{result.results.recursion.complexity.time}</td>
                        <td className="px-4 py-2">{result.results.recursion.callCount} calls</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="px-4 py-2 font-medium">Memoization</td>
                        <td className="px-4 py-2">{result.results.memoization.result}</td>
                        <td className="px-4 py-2">{result.results.memoization.executionTime.toFixed(4)}</td>
                        <td className="px-4 py-2">{result.results.memoization.complexity.time}</td>
                        <td className="px-4 py-2">{result.results.memoization.cacheSize} cache entries</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-2 font-medium">Tabulation</td>
                        <td className="px-4 py-2">{result.results.tabulation.result}</td>
                        <td className="px-4 py-2">{result.results.tabulation.executionTime.toFixed(4)}</td>
                        <td className="px-4 py-2">{result.results.tabulation.complexity.time}</td>
                        <td className="px-4 py-2">{result.results.tabulation.tableSize} table entries</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Speedup Analysis */}
              <div className="card">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Performance Analysis
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-semibold text-green-800">Memoization Speedup</h4>
                    <p className="text-green-700">
                      {result.speedupMemoOverRecursion}x faster than recursion
                    </p>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold text-blue-800">Tabulation Speedup</h4>
                    <p className="text-blue-700">
                      {result.speedupTabulationOverRecursion}x faster than recursion
                    </p>
                  </div>
                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <h4 className="font-semibold text-yellow-800">Key Insights</h4>
                    <ul className="text-yellow-700 list-disc list-inside">
                      <li>Recursion is exponential O(2^n) - becomes unusable quickly</li>
                      <li>Memoization and tabulation are both O(n) - much more efficient</li>
                      <li>Memoization uses recursion with caching</li>
                      <li>Tabulation uses iteration with a table</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ComparisonPage;

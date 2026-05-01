import { useState } from 'react';

const InputPanel = ({ config, onRun, loading, error }) => {
  const [inputs, setInputs] = useState({});

  const handleChange = (field, value) => {
    setInputs({
      ...inputs,
      [field]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    try {
      // Parse JSON inputs
      const processedInputs = {};
      config.inputFields.forEach(field => {
        if (field.type === 'textarea') {
          processedInputs[field.name] = JSON.parse(inputs[field.name] || '[]');
        } else if (field.type === 'number') {
          processedInputs[field.name] = parseFloat(inputs[field.name]);
        } else {
          processedInputs[field.name] = inputs[field.name];
        }
      });

      onRun(processedInputs);
    } catch (error) {
      alert('Invalid input format. Please check your JSON syntax.');
    }
  };

  return (
    <div className="card sticky top-6">
      <p className="section-kicker">Configure</p>
      <h3 className="mb-5 mt-1 text-2xl font-black text-slate-950">
        Input Parameters
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        {config.inputFields.map((field) => (
          <div key={field.name}>
            <label className="mb-2 block text-sm font-bold text-slate-700">
              {field.label}
            </label>
            {field.type === 'textarea' ? (
              <textarea
                value={inputs[field.name] || ''}
                onChange={(e) => handleChange(field.name, e.target.value)}
                className="input h-36 resize-none font-mono text-sm"
                placeholder={field.placeholder}
                required
              />
            ) : (
              <input
                type={field.type}
                value={inputs[field.name] || ''}
                onChange={(e) => handleChange(field.name, e.target.value)}
                className="input"
                placeholder={field.placeholder}
                required
              />
            )}
          </div>
        ))}

        {error && (
          <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm font-semibold text-rose-700">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary w-full disabled:opacity-50"
        >
          {loading ? 'Running Algorithm...' : 'Run Algorithm'}
        </button>
      </form>

      {/* Example Inputs */}
      <div className="mt-6 border-t border-slate-200 pt-6">
        <h4 className="mb-2 text-sm font-black text-slate-900">Example Inputs</h4>
        <div className="space-y-2 text-xs text-slate-600">
          {config.name === 'Activity Selection' && (
            <div>
              <p><strong>Activities:</strong></p>
              <pre className="overflow-x-auto rounded-lg bg-slate-100 p-3 text-xs">
{`[
  {"start": 1, "end": 4, "activity": "A"},
  {"start": 3, "end": 5, "activity": "B"},
  {"start": 0, "end": 6, "activity": "C"},
  {"start": 5, "end": 7, "activity": "D"},
  {"start": 3, "end": 9, "activity": "E"},
  {"start": 5, "end": 9, "activity": "F"},
  {"start": 6, "end": 10, "activity": "G"},
  {"start": 8, "end": 11, "activity": "H"},
  {"start": 8, "end": 12, "activity": "I"},
  {"start": 2, "end": 14, "activity": "J"},
  {"start": 12, "end": 16, "activity": "K"}
]`}
              </pre>
            </div>
          )}

          {(config.name === 'Fractional Knapsack' || config.name === '0/1 Knapsack') && (
            <div>
              <p><strong>Items:</strong></p>
              <pre className="overflow-x-auto rounded-lg bg-slate-100 p-3 text-xs">
{`[
  {"value": 60, "weight": 10},
  {"value": 100, "weight": 20},
  {"value": 120, "weight": 30}
]`}
              </pre>
              <p><strong>Capacity:</strong> 50</p>
            </div>
          )}

          {config.name === 'Longest Common Subsequence' && (
            <div>
              <p><strong>Text 1:</strong> ABCBDAB</p>
              <p><strong>Text 2:</strong> BDCABA</p>
            </div>
          )}

          {config.name === 'Fibonacci Comparison' && (
            <div>
              <p><strong>n:</strong> 10</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InputPanel;

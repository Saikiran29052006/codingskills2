import { useEffect, useMemo, useState } from 'react';

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const StatPill = ({ label, value, tone = 'blue' }) => {
  const tones = {
    blue: 'border-sky-200 bg-sky-50 text-sky-900',
    green: 'border-emerald-200 bg-emerald-50 text-emerald-900',
    amber: 'border-amber-200 bg-amber-50 text-amber-900',
    rose: 'border-rose-200 bg-rose-50 text-rose-900',
  };

  return (
    <div className={`rounded-lg border px-3 py-2 ${tones[tone]}`}>
      <div className="text-xs font-semibold uppercase tracking-wide opacity-70">{label}</div>
      <div className="mt-1 text-lg font-bold">{value}</div>
    </div>
  );
};

const Visualizer = ({ algorithm, result, inputData, currentStep, onStepChange }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [speed, setSpeed] = useState(850);

  const steps = result?.steps || [];
  const visibleStep = clamp(currentStep || 0, 0, Math.max(steps.length - 1, 0));
  const progress = steps.length > 1 ? (visibleStep / (steps.length - 1)) * 100 : result ? 100 : 0;

  useEffect(() => {
    if (!isAnimating || !steps.length) return undefined;

    if (visibleStep >= steps.length - 1) {
      setIsAnimating(false);
      return undefined;
    }

    const timer = setTimeout(() => {
      onStepChange(visibleStep + 1);
    }, speed);

    return () => clearTimeout(timer);
  }, [isAnimating, onStepChange, speed, steps.length, visibleStep]);

  useEffect(() => {
    setIsAnimating(false);
  }, [result]);

  const startAnimation = () => {
    if (!steps.length) return;
    if (visibleStep >= steps.length - 1) onStepChange(0);
    setIsAnimating(true);
  };

  const selectedIndices = useMemo(() => {
    if (!result?.result?.selected) return new Set();
    return new Set(result.result.selected.map((item) => item.itemIndex));
  }, [result]);

  const renderActivitySelection = () => {
    if (!inputData || !result) return null;

    const selectedActivities = result.result.map((activity) => ({
      name: activity.activity,
      start: Number(activity.start),
      end: Number(activity.end),
    }));
    const minTime = Math.min(...inputData.activities.map((activity) => Number(activity.start)));
    const maxTime = Math.max(...inputData.activities.map((activity) => Number(activity.end)));
    const span = Math.max(maxTime - minTime, 1);

    return (
      <div className="space-y-5">
        <div className="scene-panel">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-500">Greedy timeline</p>
              <h4 className="text-xl font-bold text-slate-950">Earliest finishing activity wins</h4>
            </div>
            <StatPill label="Selected" value={`${result.result.length}/${inputData.activities.length}`} tone="green" />
          </div>

          <div className="relative h-80 overflow-hidden rounded-lg border border-slate-200 bg-white">
            <div className="absolute inset-x-8 top-8 h-px bg-slate-200" />
            {inputData.activities.map((activity, idx) => {
              const isSelected = selectedActivities.some((selected) => (
                selected.name === activity.activity &&
                selected.start === Number(activity.start) &&
                selected.end === Number(activity.end)
              ));
              const left = ((activity.start - minTime) / span) * 78 + 6;
              const width = Math.max(((activity.end - activity.start) / span) * 78, 8);
              const top = 52 + (idx % 7) * 32;

              return (
                <div
                  key={`${activity.activity}-${idx}`}
                  className={`timeline-bar ${isSelected ? 'timeline-bar-selected' : 'timeline-bar-muted'}`}
                  style={{
                    left: `${left}%`,
                    width: `${width}%`,
                    top,
                    animationDelay: `${idx * 90}ms`,
                  }}
                >
                  <span className="font-bold">{activity.activity || `A${idx}`}</span>
                  <span className="text-xs opacity-80">{activity.start}-{activity.end}</span>
                </div>
              );
            })}
            <div className="absolute bottom-4 left-8 right-8 flex justify-between text-xs font-semibold text-slate-400">
              <span>{minTime}</span>
              <span>time</span>
              <span>{maxTime}</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderKnapsack = () => {
    if (!inputData || !result) return null;

    const isFractional = algorithm === 'fractional-knapsack';
    const totalValue = result.result.totalValue ?? result.result.maxValue;
    const fillPercent = clamp(((result.result.totalWeight || 0) / inputData.capacity) * 100, 0, 100);

    return (
      <div className="space-y-5">
        <div className="scene-panel">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-slate-500">{isFractional ? 'Ratio driven greedy' : 'Dynamic programming choice map'}</p>
              <h4 className="text-xl font-bold text-slate-950">Pack maximum value into limited capacity</h4>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <StatPill label="Value" value={totalValue} tone="green" />
              <StatPill label="Weight" value={`${result.result.totalWeight}/${inputData.capacity}`} tone="amber" />
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {inputData.items.map((item, idx) => {
                const selected = result.result.selected?.find((entry) => entry.itemIndex === idx);
                const ratio = item.weight ? item.value / item.weight : 0;
                return (
                  <div
                    key={idx}
                    className={`item-card ${selectedIndices.has(idx) ? 'item-card-selected' : ''}`}
                    style={{ animationDelay: `${idx * 100}ms` }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-bold text-slate-950">Item {idx}</div>
                        <div className="mt-1 text-xs font-medium text-slate-500">ratio {ratio.toFixed(2)}</div>
                      </div>
                      <div className="rounded-md bg-slate-950 px-2 py-1 text-xs font-bold text-white">
                        {selected ? (isFractional ? `${Number(selected.fraction).toFixed(2)}x` : 'take') : 'skip'}
                      </div>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                      <span className="rounded-md bg-slate-100 px-2 py-1">V {item.value}</span>
                      <span className="rounded-md bg-slate-100 px-2 py-1">W {item.weight}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="knapsack-vessel">
              <div className="knapsack-fill" style={{ height: `${fillPercent}%` }} />
              <div className="relative z-10 text-center">
                <div className="text-4xl font-black text-slate-950">{Math.round(fillPercent)}%</div>
                <div className="mt-1 text-sm font-semibold text-slate-500">capacity used</div>
              </div>
              {result.result.selected?.map((item, idx) => (
                <div
                  key={`${item.itemIndex}-${idx}`}
                  className="floating-token"
                  style={{
                    left: `${20 + (idx % 3) * 24}%`,
                    bottom: `${18 + idx * 15}%`,
                    animationDelay: `${idx * 160}ms`,
                  }}
                >
                  I{item.itemIndex}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderLCS = () => {
    if (!inputData || !result) return null;

    const letters1 = inputData.text1.split('');
    const letters2 = inputData.text2.split('');
    const lcsLetters = new Set(result.result.lcs.split(''));
    const gridCells = [];

    for (let row = 0; row < Math.min(letters1.length, 8); row += 1) {
      for (let col = 0; col < Math.min(letters2.length, 8); col += 1) {
        const match = letters1[row] === letters2[col];
        gridCells.push({ row, col, match });
      }
    }

    return (
      <div className="scene-panel">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-slate-500">DP matrix scan</p>
            <h4 className="text-xl font-bold text-slate-950">Matching characters form the path</h4>
          </div>
          <StatPill label="LCS length" value={result.result.length} tone="blue" />
        </div>

        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-3">
            {[letters1, letters2].map((letters, row) => (
              <div key={row} className="flex flex-wrap gap-2 rounded-lg border border-slate-200 bg-white p-3">
                {letters.map((letter, idx) => (
                  <span
                    key={`${letter}-${idx}`}
                    className={`letter-chip ${lcsLetters.has(letter) ? 'letter-chip-hit' : ''}`}
                    style={{ animationDelay: `${idx * 70}ms` }}
                  >
                    {letter}
                  </span>
                ))}
              </div>
            ))}
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <div className="text-xs font-bold uppercase tracking-wide text-emerald-700">Result</div>
              <div className="mt-2 font-mono text-2xl font-black text-emerald-950">"{result.result.lcs}"</div>
            </div>
          </div>

          <div className="dp-grid" style={{ gridTemplateColumns: `repeat(${Math.min(letters2.length, 8)}, minmax(28px, 1fr))` }}>
            {gridCells.map((cell, idx) => (
              <div
                key={`${cell.row}-${cell.col}`}
                className={`dp-cell ${cell.match ? 'dp-cell-match' : ''}`}
                style={{ animationDelay: `${idx * 28}ms` }}
              >
                {cell.match ? letters1[cell.row] : ''}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderFibonacci = () => {
    if (!inputData || !result) return null;

    const methods = [
      ['Recursion', result.results.recursion, 'rose'],
      ['Memoization', result.results.memoization, 'blue'],
      ['Tabulation', result.results.tabulation, 'green'],
    ];
    const maxTime = Math.max(...methods.map(([, data]) => data.executionTime), 0.0001);

    return (
      <div className="scene-panel">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-slate-500">Performance race</p>
            <h4 className="text-xl font-bold text-slate-950">Three strategies compete for F({inputData.n})</h4>
          </div>
          <StatPill label="Answer" value={result.results.tabulation.result} tone="green" />
        </div>

        <div className="space-y-4">
          {methods.map(([name, data, tone], idx) => (
            <div key={name} className="race-row">
              <div className="w-28 text-sm font-bold text-slate-700">{name}</div>
              <div className="race-track">
                <div
                  className={`race-bar race-bar-${tone}`}
                  style={{
                    width: `${clamp((data.executionTime / maxTime) * 100, 8, 100)}%`,
                    animationDelay: `${idx * 160}ms`,
                  }}
                />
              </div>
              <div className="w-24 text-right text-sm font-bold text-slate-600">{data.executionTime.toFixed(4)}ms</div>
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <StatPill label="Calls" value={result.results.recursion.callCount || 0} tone="rose" />
          <StatPill label="Cache" value={result.results.memoization.cacheSize || 0} tone="blue" />
          <StatPill label="Table" value={result.results.tabulation.tableSize || 0} tone="green" />
        </div>
      </div>
    );
  };

  const renderVisualization = () => {
    switch (algorithm) {
      case 'activity-selection':
        return renderActivitySelection();
      case 'fractional-knapsack':
      case 'knapsack-01':
        return renderKnapsack();
      case 'lcs':
        return renderLCS();
      case 'fibonacci':
        return renderFibonacci();
      default:
        return <div>Visualization not available for this algorithm</div>;
    }
  };

  return (
    <div className="card card-elevated">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="section-kicker">Live visualization</p>
          <h3 className="text-2xl font-black text-slate-950">Algorithm motion lab</h3>
        </div>

        {steps.length > 0 && (
          <div className="flex items-center gap-2">
            <button onClick={() => onStepChange(Math.max(0, visibleStep - 1))} disabled={visibleStep === 0} className="icon-btn disabled:opacity-40">
              Prev
            </button>
            <button onClick={startAnimation} disabled={isAnimating} className="btn btn-primary disabled:opacity-50">
              {isAnimating ? 'Playing' : 'Play'}
            </button>
            <button onClick={() => onStepChange(Math.min(steps.length - 1, visibleStep + 1))} disabled={visibleStep === steps.length - 1} className="icon-btn disabled:opacity-40">
              Next
            </button>
          </div>
        )}
      </div>

      {!result ? (
        <div className="empty-visual">
          <div className="empty-node" />
          <p className="text-lg font-bold text-slate-800">Run an algorithm to activate the visual trace.</p>
          <p className="mt-2 text-sm text-slate-500">The scene will animate comparisons, selections, and DP state changes.</p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="h-2 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-gradient-to-r from-sky-500 via-emerald-500 to-amber-400 transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>

          {renderVisualization()}

          {steps.length > 0 && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="mb-2 flex items-center justify-between">
                <h5 className="font-bold text-slate-950">Current Step</h5>
                <span className="text-sm font-semibold text-slate-500">{visibleStep + 1}/{steps.length}</span>
              </div>
              <p className="text-sm leading-6 text-slate-700">{steps[visibleStep]}</p>
              <input
                type="range"
                min="0"
                max={steps.length - 1}
                value={visibleStep}
                onChange={(event) => onStepChange(Number(event.target.value))}
                className="mt-4 w-full accent-sky-600"
              />
              <div className="mt-3 flex items-center gap-3 text-xs font-semibold text-slate-500">
                <span>Speed</span>
                <input
                  type="range"
                  min="350"
                  max="1400"
                  step="50"
                  value={speed}
                  onChange={(event) => setSpeed(Number(event.target.value))}
                  className="w-36 accent-emerald-600"
                />
              </div>
            </div>
          )}

          <div className="result-strip">
            <div>
              <div className="text-xs font-bold uppercase tracking-wide text-sky-700">Final result</div>
              <p className="mt-1 text-sm font-medium text-slate-700">{result.explanation}</p>
            </div>
            {result.complexity && (
              <div className="grid grid-cols-2 gap-2 text-sm">
                <StatPill label="Time" value={result.complexity.time} tone="blue" />
                <StatPill label="Space" value={result.complexity.space} tone="amber" />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Visualizer;

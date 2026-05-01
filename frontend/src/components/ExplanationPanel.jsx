const ExplanationPanel = ({ result, currentStep, onStepChange }) => {
  if (!result || !result.steps) return null;

  const safeStep = Math.min(Math.max(currentStep, 0), result.steps.length - 1);

  return (
    <div className="card">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="section-kicker">Trace log</p>
          <h3 className="text-2xl font-black text-slate-950">Step-by-step explanation</h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onStepChange(Math.max(0, safeStep - 1))}
            disabled={safeStep === 0}
            className="btn btn-secondary disabled:opacity-50"
          >
            Previous
          </button>
          <button
            onClick={() => onStepChange(Math.min(result.steps.length - 1, safeStep + 1))}
            disabled={safeStep === result.steps.length - 1}
            className="btn btn-secondary disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
          <div className="mb-2 text-sm font-black uppercase tracking-wide text-amber-700">
            Step {safeStep + 1} of {result.steps.length}
          </div>
          <p className="leading-7 text-amber-950">{result.steps[safeStep]}</p>
        </div>

        <div className="max-h-80 space-y-2 overflow-y-auto pr-1">
          {result.steps.map((step, idx) => (
            <button
              key={idx}
              type="button"
              className={`w-full rounded-lg border p-3 text-left transition ${
                idx === safeStep
                  ? 'border-sky-300 bg-sky-50 shadow-md shadow-sky-100'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
              }`}
              onClick={() => onStepChange(idx)}
            >
              <span className="mr-2 font-black text-slate-500">{idx + 1}.</span>
              <span className="text-sm font-medium text-slate-700">{step}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-4 md:grid-cols-3">
        <div className="md:col-span-1">
          <div className="text-xs font-black uppercase tracking-wide text-emerald-700">Final result</div>
          <p className="mt-1 text-sm font-semibold text-emerald-950">{result.explanation}</p>
        </div>
        <div className="rounded-lg bg-white p-3 text-sm">
          <div className="font-black text-slate-950">Time Complexity</div>
          <div className="mt-1 text-slate-600">{result.complexity.time}</div>
        </div>
        <div className="rounded-lg bg-white p-3 text-sm">
          <div className="font-black text-slate-950">Space Complexity</div>
          <div className="mt-1 text-slate-600">{result.complexity.space}</div>
        </div>
      </div>
    </div>
  );
};

export default ExplanationPanel;

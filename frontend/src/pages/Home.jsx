import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const algorithms = [
    {
      id: 'activity-selection',
      name: 'Activity Selection',
      type: 'Greedy',
      description: 'Select the best non-overlapping activities on a live timeline.',
      accent: 'from-emerald-400 to-sky-500',
    },
    {
      id: 'fractional-knapsack',
      name: 'Fractional Knapsack',
      type: 'Greedy',
      description: 'Watch high-ratio items flow into a capacity-bound knapsack.',
      accent: 'from-amber-400 to-emerald-500',
    },
    {
      id: 'knapsack-01',
      name: '0/1 Knapsack',
      type: 'Dynamic Programming',
      description: 'Explore value decisions with animated item states.',
      accent: 'from-sky-400 to-indigo-500',
    },
    {
      id: 'lcs',
      name: 'Longest Common Subsequence',
      type: 'Dynamic Programming',
      description: 'Trace character matches across a compact DP matrix.',
      accent: 'from-fuchsia-400 to-sky-500',
    },
    {
      id: 'fibonacci',
      name: 'Fibonacci Comparison',
      type: 'Dynamic Programming',
      description: 'Compare recursion, memoization, and tabulation in a performance race.',
      accent: 'from-rose-400 to-amber-500',
    },
  ];

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 py-6">
            <div>
              <p className="section-kicker">Algorithm studio</p>
              <h1 className="text-3xl font-black text-slate-950">AlgoViz</h1>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-bold text-slate-700">
                {user?.email}
              </span>
              <button onClick={logout} className="btn btn-secondary">
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="mb-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="py-6">
            <p className="section-kicker">Interactive algorithm visualizer</p>
            <h2 className="mt-3 max-w-3xl text-4xl font-black leading-tight text-slate-950 sm:text-5xl">
              Run algorithms and watch the decisions move.
            </h2>
            <p className="mt-4 max-w-2xl text-lg font-medium leading-8 text-slate-600">
              Choose an algorithm, submit input, and inspect each step with richer timelines,
              animated selections, DP grids, and performance motion.
            </p>
          </div>

          <div className="scene-panel flex min-h-72 items-center justify-center overflow-hidden">
            <div className="relative h-56 w-full max-w-md">
              {[0, 1, 2, 3, 4].map((idx) => (
                <div
                  key={idx}
                  className="absolute rounded-xl bg-white p-4 shadow-xl shadow-slate-200"
                  style={{
                    left: `${idx * 14}%`,
                    top: `${(idx % 3) * 28}px`,
                    width: '46%',
                    animation: `rise-in 600ms ease ${idx * 90}ms both, float-token 3s ease-in-out ${idx * 120}ms infinite`,
                  }}
                >
                  <div className={`h-2 rounded-full bg-gradient-to-r ${algorithms[idx].accent}`} />
                  <div className="mt-3 h-3 w-2/3 rounded bg-slate-100" />
                  <div className="mt-2 h-3 w-1/2 rounded bg-slate-100" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {algorithms.map((algorithm) => (
            <button
              key={algorithm.id}
              type="button"
              className="card group text-left transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
              onClick={() => navigate(`/visualizer/${algorithm.id}`)}
            >
              <div className={`mb-5 h-2 rounded-full bg-gradient-to-r ${algorithm.accent}`} />
              <div className="mb-4 flex items-start justify-between gap-3">
                <h3 className="text-xl font-black text-slate-950">{algorithm.name}</h3>
                <span className={`rounded-md px-2 py-1 text-xs font-black ${
                  algorithm.type === 'Greedy'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-sky-100 text-sky-800'
                }`}>
                  {algorithm.type}
                </span>
              </div>
              <p className="min-h-14 text-sm font-medium leading-6 text-slate-600">{algorithm.description}</p>
              <div className="mt-5 text-sm font-black text-sky-700 transition group-hover:translate-x-1">
                Open visualizer
              </div>
            </button>
          ))}
        </section>

        <section className="mt-8 rounded-xl border border-slate-200 bg-slate-950 p-6 text-white shadow-2xl shadow-slate-300">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-sky-300">Performance lab</p>
              <h3 className="mt-2 text-2xl font-black">Compare Fibonacci strategies</h3>
            </div>
            <button onClick={() => navigate('/comparison')} className="btn bg-white text-slate-950 hover:-translate-y-0.5">
              View Comparisons
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;

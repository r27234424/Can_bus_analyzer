import GaugeComponent from "react-gauge-component";

export default function HealthGauge({
  score = 80.85,
}) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mt-8">

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">
          System Health Score
        </h2>

        <span className="text-sm text-slate-400">
          Overall Vehicle Health
        </span>
      </div>

      <div className="flex justify-center">

        <GaugeComponent
          value={score}
          type="radial"
          labels={{
            valueLabel: {
              style: {
                fill: "#ffffff",
                fontSize: "40px",
              },
            },
          }}
          arc={{
            subArcs: [
              {
                limit: 40,
                color: "#EF4444",
              },
              {
                limit: 70,
                color: "#F59E0B",
              },
              {
                limit: 100,
                color: "#10B981",
              },
            ],
          }}
        />

      </div>

      <div className="grid md:grid-cols-3 gap-4 mt-6">

        <div className="bg-slate-800 rounded-xl p-4">
          <p className="text-slate-400 text-sm">
            Communication
          </p>

          <h3 className="text-green-400 text-2xl font-bold">
            100%
          </h3>
        </div>

        <div className="bg-slate-800 rounded-xl p-4">
          <p className="text-slate-400 text-sm">
            Signal Quality
          </p>

          <h3 className="text-blue-400 text-2xl font-bold">
            92%
          </h3>
        </div>

        <div className="bg-slate-800 rounded-xl p-4">
          <p className="text-slate-400 text-sm">
            Error Rate
          </p>

          <h3 className="text-red-400 text-2xl font-bold">
            1.9%
          </h3>
        </div>

      </div>
    </div>
  );
}
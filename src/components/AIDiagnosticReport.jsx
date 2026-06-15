import { Battery, BrainCircuit, CheckCircle, Dot, FileSearchCorner } from "lucide-react";

export default function AIDiagnosticReport() {
  return (
    <div className="mt-8 bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
      {/* header */}
      <div className="flex items-center gap-3 px-6 py-4 border-b border-zinc-800">
        <BrainCircuit className="text-teal-400" size={24} />

        <div>
          <h2 className="text-2xl font-bold text-white">
            AI Diagonistic Report
          </h2>
          <p className="text-sm text-slate-400">
            AI-generated analysis based on decoded CAN signals
          </p>
        </div>
      </div>

      {/* summary */}
      <div className="p-6">
        <div className="bg-zinc-800 rounded-xl p-5 border border-zinc-700">
          <h3 className="text-lg font-semibold text-white mb-3">Summary</h3>

          <p className="text-slate-300 leading-relaxed">
            Vehicle communication is functioning normally with a communication
            health score of 100%. Analysis detected 383 anomalies, primarily
            related to brake pressure fluctuations and battery voltage
            inconsistencies. Engine RPM and vehicle speed signals remained
            stable throughout the recording period. Further inspection of the
            battery system and braking subsystem is recommended.
          </p>
        </div>

        {/* findings */}
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            Key Findings
          </h3>

          <div className="space-y-3">

            <div className="flex items-start gap-3 bg-zinc-800 p-4 rounded-xl">
              <FileSearchCorner
                className="text-yellow-400 mt-1"
                size={18}
              />

              <div>
                <p className="text-white font-medium">
                  Brake Pressure Anomaly
                </p>

                <p className="text-slate-400 text-sm">
                  Multiple abnormal pressure spikes detected
                  above expected operating range.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-zinc-800 p-4 rounded-xl">
              <Battery
                className="text-red-400 mt-1"
                size={18}
              />

              <div>
                <p className="text-white font-medium">
                  Battery Voltage Warning
                </p>

                <p className="text-slate-400 text-sm">
                  Voltage dips detected that may indicate
                  battery degradation or charging issues.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-zinc-800 p-4 rounded-xl">
              <CheckCircle
                className="text-green-400 mt-1"
                size={18}
              />

              <div>
                <p className="text-white font-medium">
                  Network Communication Healthy
                </p>

                <p className="text-slate-400 text-sm">
                  No CAN bus communication loss or ECU
                  synchronization issues detected.
                </p>
              </div>
            </div>

          </div>
        </div>

         {/* recommendations */}
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            Recommendations
          </h3>

          <div className="bg-zinc-800 rounded-xl p-5">
            <ul className="space-y-3 text-slate-300">

              <li className="flex gap-3">
                <Dot
                  className="text-blue-400 shrink-0 mt-1"
                  size={20}
                />
                Inspect brake pressure sensor calibration.
              </li>

              <li className="flex gap-3">
                <Dot
                  className="text-blue-400 shrink-0 mt-1"
                  size={20}
                />
                Perform battery health and charging system
                diagnostics.
              </li>

              <li className="flex gap-3">
                <Dot
                  className="text-blue-400 shrink-0 mt-1"
                  size={20}
                />
                Continue monitoring voltage fluctuations
                during vehicle operation.
              </li>

            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

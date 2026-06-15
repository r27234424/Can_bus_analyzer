export default function DecodedSignalsTable() {
  const data = [
    {
      VehicleSpeed: 36.2,
      EngineRPM: 770,
      Timestamp: 0.01,
      CAN_ID: "0x100",
      BrakePressure: null,
      ABS_Status: null,
      DoorStatus: null,
      BatteryVoltage: null,
      HeadlightStatus: null,
    },
    {
      VehicleSpeed: null,
      EngineRPM: null,
      Timestamp: 0.02,
      CAN_ID: "0x101",
      BrakePressure: 6401.3,
      ABS_Status: 1,
      DoorStatus: null,
      BatteryVoltage: null,
      HeadlightStatus: null,
    },
    {
      VehicleSpeed: null,
      EngineRPM: null,
      Timestamp: 0.03,
      CAN_ID: "0x102",
      BrakePressure: null,
      ABS_Status: null,
      DoorStatus: 93,
      BatteryVoltage: 5.13,
      HeadlightStatus: 3,
    },
    {
      VehicleSpeed: 32.3,
      EngineRPM: 770,
      Timestamp: 0.04,
      CAN_ID: "0x100",
      BrakePressure: null,
      ABS_Status: null,
      DoorStatus: null,
      BatteryVoltage: null,
      HeadlightStatus: null,
    },
    {
      VehicleSpeed: null,
      EngineRPM: null,
      Timestamp: 0.05,
      CAN_ID: "0x101",
      BrakePressure: 4659.7,
      ABS_Status: 1,
      DoorStatus: null,
      BatteryVoltage: null,
      HeadlightStatus: null,
    },
  ];

  return (
    <div className="mt-8">
      <h2 className="text-3xl font-bold text-white mb-6">
        Decoded Signals
      </h2>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-zinc-800 text-slate-300">
              <tr>
                <th className="px-4 py-3">#</th>
                <th className="px-4 py-3">VehicleSpeed</th>
                <th className="px-4 py-3">EngineRPM</th>
                <th className="px-4 py-3">Timestamp</th>
                <th className="px-4 py-3">CAN_ID</th>
                <th className="px-4 py-3">BrakePressure</th>
                <th className="px-4 py-3">ABS_Status</th>
                <th className="px-4 py-3">DoorStatus</th>
                <th className="px-4 py-3">BatteryVoltage</th>
                <th className="px-4 py-3">HeadlightStatus</th>
              </tr>
            </thead>

            <tbody>
              {data.map((row, index) => (
                <tr
                  key={index}
                  className="border-t border-zinc-800 hover:bg-zinc-800/40"
                >
                  <td className="px-4 py-3 text-slate-400">
                    {index}
                  </td>

                  <td className="px-4 py-3 text-white">
                    {row.VehicleSpeed ?? "None"}
                  </td>

                  <td className="px-4 py-3 text-white">
                    {row.EngineRPM ?? "None"}
                  </td>

                  <td className="px-4 py-3 text-white">
                    {row.Timestamp}
                  </td>

                  <td className="px-4 py-3 text-white">
                    {row.CAN_ID}
                  </td>

                  <td className="px-4 py-3 text-white">
                    {row.BrakePressure ?? "None"}
                  </td>

                  <td className="px-4 py-3 text-white">
                    {row.ABS_Status ?? "None"}
                  </td>

                  <td className="px-4 py-3 text-white">
                    {row.DoorStatus ?? "None"}
                  </td>

                  <td className="px-4 py-3 text-white">
                    {row.BatteryVoltage ?? "None"}
                  </td>

                  <td className="px-4 py-3 text-white">
                    {row.HeadlightStatus ?? "None"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
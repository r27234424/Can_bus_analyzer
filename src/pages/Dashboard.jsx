import AIDiagnosticReport from "../components/AIDiagnosticReport";
import DecodedSignalsTable from "../components/DecodedSignalsTable";
import EcuMappingTable from "../components/ECUMappingTable";
import FileUpload from "../components/FileUpload";
import MetricsSection from "../components/MetricsSection";
import Navbar from "../components/Navbar";
import SignalTrendCharts from "../components/SignalTrendCharts";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      <div className="flex">
        
        {/* sidebar */}
        <aside className="w-80 border-r border-slate-800 bg-slate-950 p-5 min-h-[calc(100vh-64px)]">

          <FileUpload />
        </aside>

        {/* main Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          <h1 className="text-3xl font-bold text-white mb-6">
            Dashboard
          </h1>

          <MetricsSection />

          <DecodedSignalsTable />

          <EcuMappingTable />

          <AIDiagnosticReport />

          <SignalTrendCharts />

          
        </main>

      </div>
    </div>
  );
}
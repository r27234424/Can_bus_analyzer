import AIDiagnosticReport from "../components/AIDiagnosticReport";
import DecodedSignalsTable from "../components/DecodedSignalsTable";
import EcuMappingTable from "../components/ECUMappingTable";
import FileUpload from "../components/FileUpload";
// import HealthGauge from "../components/HealthGauge";
import MetricsSection from "../components/MetricsSection";
import Navbar from "../components/Navbar";
import SignalTrendCharts from "../components/SignalTrendCharts";

export default function Dashboard() {
    return (
        <div className="min-h-screen bg-black">
            <Navbar />
            
            <div className="items-center justify-center">
                <h1 className="text-3xl font-bold text-white pl-5 pt-5">Dashboard</h1>
                <main className="max-w-7xl mx-auto p-6">
                    <FileUpload/>
                    {/* <HealthGauge /> */}
                    <DecodedSignalsTable />
                    <MetricsSection />
                    <EcuMappingTable />
                    <AIDiagnosticReport />
                    <SignalTrendCharts />
                </main>
            </div>
        </div>
        
    )
}
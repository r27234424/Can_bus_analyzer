import { CheckCircle, AlertCircle, FileText, Database } from "lucide-react";

export default function SessionStatus({ canFiles = [], dbcFile }) {
  const ready = canFiles.length > 0;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mt-3">
      <h3 className="text-white font-semibold mb-4">Current Session</h3>

      <div className="space-y-3">
        {/* CAN File */}

        <div className="flex items-start gap-3">
          <FileText size={18} className="text-blue-400 mt-1" />

          <div>
            <p className="text-slate-400 text-xs">CAN Log</p>

            {/* mutiple file upload */}
            <p className="text-white text-sm">
             {canFiles.length > 0
              ? `${canFiles.length} file(s) selected`
              : "No file selected"}
            </p>
          </div>
        </div>

        {/* DBC */}

        <div className="flex items-start gap-3">
          <Database size={18} className="text-green-400 mt-1" />

          <div>
            <p className="text-slate-400 text-xs">DBC File</p>

            <p className="text-white text-sm break-all">
              {dbcFile ? dbcFile.name : "Not provided"}
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 my-4" />

      {/* Status */}

      <div className="flex items-center gap-2">
        {ready ? (
          <>
            <CheckCircle size={18} className="text-green-400" />

            <span className="text-green-400 text-sm font-medium">
              Ready for Analysis
            </span>
          </>
        ) : (
          <>
            <AlertCircle size={18} className="text-yellow-400" />

            <span className="text-yellow-400 text-sm font-medium">
              Waiting for CAN Log
            </span>
          </>
        )}
      </div>
    </div>
  );
}

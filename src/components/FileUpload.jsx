import { Database, FileText, Play, Upload, X } from "lucide-react";
import { useState } from "react";
import SessionStatus from "./SessionStatus";

export default function FileUpload() {
  const [canFiles, setCanFiles] = useState([]);
  const [dbcFile, setDbcFile] = useState(null);

  return (
    <>
      {/* <div className="bg-zinc-900 border border-slate-800 rounded-2xl p-6 shadow-lg"> */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-white">Upload Files</h2>
        <h3 className="text-slate-400 text-sm mb-6">
          Upload a CAN log file and analyze CAN signals, anamolies and
          diagonistics.
        </h3>

        <div className="grid md:grid-cols-2 gap-6"></div>

        {/* Can log upload */}
        <label className="cursor-pointer">
          <input
            type="file"
            multiple
            accept=".csv,.asc,.log"
            className="hidden"
            onChange={(e) => setCanFiles(Array.from(e.target.files))}
          />

          <div className="border-2 border-slate-700 hover:border-blue-500 transition rounded-xl p-4 flex flex-col items-center justify-center">
            <Upload size={24} className="text-blue-400 mb-3" />

            <h3 className="text-white font-semibold">Upload CAN Log</h3>

            <p className="text-slate-400 text-sm mt-1">CSV, ASC or LOG file</p>
          </div>
        </label>

        {/* dbc upload */}
        <label className="cursor-pointer">
          <input
            type="file"
            accept=".dbc"
            className="hidden"
            onChange={(e) => setDbcFile(e.target.files[0])}
          />

          <div className="border-2 border-slate-700 hover:border-green-500 transition rounded-xl p-4 flex flex-col items-center justify-center mt-5">
            <Database size={24} className="text-green-400 mb-3" />

            <h3 className="text-white font-semibold">Upload DBC File</h3>

            <p className="text-slate-400 text-sm mt-1">(Optional)</p>
          </div>
        </label>
        {/* Selected Files */}

        {(canFiles || dbcFile) && (
          <div className="mt-6 space-y-3">
            {canFiles.map((file, index) => (
              <div
                key={index}
                className="flex items-center justify-between bg-slate-800 rounded-lg p-3"
              >
                <div className="flex items-center gap-3">
                  <FileText className="text-blue-400" />

                  <div>
                    <p className="text-white">{file.name}</p>

                    <p className="text-xs text-slate-400">
                      {(file.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                </div>

                <button
                  onClick={() =>
                    setCanFiles(canFiles.filter((_, i) => i !== index))
                  }
                  className="text-red-400 hover:text-red-300"
                >
                  <X size={18} />
                </button>
              </div>
            ))}

            {dbcFile && (
              <div className="flex items-center justify-between bg-slate-800 rounded-lg p-3">
                <div className="flex items-center gap-3">
                  <Database className="text-green-400" />

                  <div>
                    <p className="text-white">{dbcFile.name}</p>

                    <p className="text-xs text-slate-400">
                      {(dbcFile.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setDbcFile(null)}
                  className="text-red-400 hover:text-red-300"
                >
                  <X size={18} />
                </button>
              </div>
            )}
          </div>
        )}

        <SessionStatus canFiles={canFiles} dbcFile={dbcFile} />
      </div>

      {/* Analyze Button */}

      <div className="mt-4">
        <button
          disabled={canFiles.length === 0}
          className="w-full flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 disabled:bg-slate-700 text-white py-3 rounded-xl font-medium cursor-pointer"
        >
          <Play size={18} />
          Analyze Logs
        </button>
      </div>
    </>
  );
}

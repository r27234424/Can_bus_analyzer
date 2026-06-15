// import { Activity } from "lucide-react";

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 bg-gray-950 backdrop-blur border-b border-slate-800">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

                {/* left section */}
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg">
                        <img src="\sport-car.png" alt="" className="w-20"/>
                    </div>
                    <div>
                         <h1 className="text-lg font-bold text-white">CAN Bus Log Ananlyzer</h1>

                    </div>
                </div>

                {/* right section */}
                <div className="flex items-center gap-4">
                    {/* <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20">
                        {/* <Activity size={15} className="text-green-400"/> */}
                        {/* <span className="text-sm text-green-400">
                            Online
                        </span>
                    </div> */}

                    <button className="text-white font-medium cursor-pointer">Stop</button>
                    <button className="text-white font-medium cursor-pointer">Deploy</button>
                </div>
            </div>
        </nav>
    )
}
import React, { useState } from "react";
import ScanForm from "./components/ScanForm";
import Report from "./components/Report";
import LottieIcon from "./components/LottieIcon";
import scanAnimation from "./assets/lottie/scan.json";


export default function App() {
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 dark:from-gray-900 dark:to-gray-800 transition-colors">

        {/* HEADER */}
        <header className="relative overflow-hidden">
          {/* SVG BACKGROUND */}
          <svg
            className="absolute inset-0 w-full h-full opacity-20"
            viewBox="0 0 800 400"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="120" cy="120" r="140" fill="#2563eb" />
            <circle cx="680" cy="280" r="180" fill="#22c55e" />
          </svg>

          <div className="relative max-w-7xl mx-auto px-6 py-14 flex flex-col md:flex-row items-center justify-between gap-10">
            <div>
              <h1 className="text-5xl font-extrabold tracking-tight">
                Accessibility Analyzer
              </h1>
              <p className="mt-4 max-w-xl text-lg text-gray-600 dark:text-gray-400">
                Scan websites for accessibility, usability & WCAG compliance
              </p>

              <button
                onClick={() => setDarkMode(!darkMode)}
                className="mt-6 px-6 py-2 rounded-full bg-black text-white dark:bg-white dark:text-black hover:scale-105 transition-transform"
              >
                {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
              </button>
            </div>

            {/* LOTTIE ANIMATION */}
            <LottieIcon animation={scanAnimation} size={240} />
          </div>
        </header>

        {/* MAIN */}
        <main className="max-w-7xl mx-auto px-6 py-12 space-y-12">
          <ScanForm
            onStart={() => {
              setLoading(true);
              setError("");
              setReportData(null);
            }}
            onComplete={(data) => {
              setLoading(false);
              setReportData(data);
            }}
            onError={(msg) => {
              setLoading(false);
              setError(msg);
            }}
          />

          {loading && (
            <div className="glass rounded-2xl p-6 text-center">
              <p className="text-lg font-semibold">Scanning website…</p>
            </div>
          )}

          {error && (
            <div className="glass rounded-2xl p-6 text-red-600">
              {error}
            </div>
          )}

          {reportData && <Report data={reportData} />}
        </main>
      </div>
    </div>
  );
}

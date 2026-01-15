import React, { useState } from "react";
import ScoreBar from "./ScoreBar";
import ViolationCard from "./ViolationCard";
import html2pdf from "html2pdf.js";
import LottieIcon from "./LottieIcon";
import insightsAnimation from "../assets/lottie/insights.json";

export default function Report({ data }) {
  const { url, timestamp, results, customIssues, usabilityScore } = data;
  const [filter, setFilter] = useState("all");

  const filteredViolations =
    filter === "all"
      ? results.violations
      : results.violations.filter(v => v.impact === filter);

  const stats = {
    critical: results.violations.filter(v => v.impact === "critical").length,
    moderate: results.violations.filter(v => v.impact === "moderate").length,
    minor: results.violations.filter(v => !v.impact || v.impact === "minor").length
  };

  return (
    <div id="report-content" className="space-y-14">

      {/* ===== SUMMARY ===== */}
      <div className="bg-white rounded-3xl shadow-2xl p-10 animate-fade-up">
        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* LEFT */}
          <div>
            <h2 className="text-4xl font-extrabold text-gray-900 mb-2">
              Accessibility Report
            </h2>

            <p className="text-gray-600">{url}</p>
            <p className="text-gray-400 text-sm mb-8">
              Scanned on {new Date(timestamp).toLocaleString()}
            </p>

            <div className="grid grid-cols-3 gap-4">
              <div className="rounded-xl p-5 text-center bg-gradient-to-br from-red-100 to-red-50 border border-red-200 shadow-sm">
                <p className="text-xs font-bold uppercase text-red-700">Critical</p>
                <p className="text-3xl font-extrabold text-red-800 mt-1">
                  {stats.critical}
                </p>
              </div>

              <div className="rounded-xl p-5 text-center bg-gradient-to-br from-yellow-100 to-yellow-50 border border-yellow-200 shadow-sm">
                <p className="text-xs font-bold uppercase text-yellow-700">Moderate</p>
                <p className="text-3xl font-extrabold text-yellow-800 mt-1">
                  {stats.moderate}
                </p>
              </div>

              <div className="rounded-xl p-5 text-center bg-gradient-to-br from-blue-100 to-blue-50 border border-blue-200 shadow-sm">
                <p className="text-xs font-bold uppercase text-blue-700">Minor</p>
                <p className="text-3xl font-extrabold text-blue-800 mt-1">
                  {stats.minor}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex flex-col items-center">
            <LottieIcon animation={insightsAnimation} size={180} />
            <ScoreBar score={usabilityScore} />
          </div>
        </div>
      </div>

      {/* ===== FILTER + PDF ===== */}
      <div className="flex justify-between items-center">
        <div className="flex gap-3">
          {["all", "critical", "moderate"].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition ${
                filter === f
                  ? "bg-black text-white shadow-lg"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <button
          onClick={() =>
            html2pdf().from(document.getElementById("report-content")).save("accessibility-report.pdf")
          }
          className="bg-gradient-to-r from-black to-gray-800 text-white px-6 py-3 rounded-full shadow-lg hover:scale-105 transition"
        >
          ⬇ Download PDF
        </button>
      </div>

      {/* ===== VIOLATIONS ===== */}
      <div>
        <h3 className="text-3xl font-extrabold text-gray-900 mb-6">
          Accessibility Violations
        </h3>

        {filteredViolations.map((v, i) => (
          <ViolationCard key={i} violation={v} />
        ))}
      </div>

      {/* ===== CUSTOM ISSUES ===== */}
      <div>
        <h3 className="text-3xl font-extrabold text-gray-900 mb-4">
          Custom Issues
        </h3>

        {customIssues.map((issue, i) => (
          <div
            key={i}
            className="bg-white rounded-xl shadow p-5 mb-4 animate-fade-up"
          >
            <h4 className="font-semibold text-lg text-gray-800">
              {issue.type}
            </h4>
            <p className="text-gray-600 text-sm mt-1">
              {issue.message}
            </p>
          </div>
        ))}
      </div>

    </div>
  );
}

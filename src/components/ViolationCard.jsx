import React, { useEffect } from "react";
import Prism from "prismjs";
import "prismjs/components/prism-markup";

export default function ViolationCard({ violation }) {
  useEffect(() => {
    Prism.highlightAll();
  }, [violation]);

  const impact = violation.impact || "moderate";

  const styles = {
    critical: {
      badge: "bg-red-600 text-white",
      border: "border-red-300",
      bg: "bg-red-50"
    },
    serious: {
      badge: "bg-orange-500 text-white",
      border: "border-orange-300",
      bg: "bg-orange-50"
    },
    moderate: {
      badge: "bg-yellow-400 text-black",
      border: "border-yellow-300",
      bg: "bg-yellow-50"
    },
    minor: {
      badge: "bg-blue-500 text-white",
      border: "border-blue-300",
      bg: "bg-blue-50"
    }
  };

  const s = styles[impact] || styles.moderate;

  return (
    <div
      className={`rounded-2xl border ${s.border} ${s.bg} p-6 shadow-md hover:shadow-xl transition-all duration-300 animate-fade-up`}
    >
      {/* HEADER */}
      <div className="flex justify-between items-start gap-4 mb-3">
        <div className="min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 break-words">
            {violation.help}
          </h3>
          <p className="text-sm text-gray-700 mt-1">
            {violation.description}
          </p>
        </div>

        <span
          className={`shrink-0 px-3 py-1 rounded-full text-xs font-bold uppercase ${s.badge}`}
        >
          {impact}
        </span>
      </div>

      {/* DOC LINK */}
      <a
        href={violation.helpUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-block mt-2 text-sm font-medium text-blue-700 hover:underline"
      >
        📘 View WCAG Documentation
      </a>

      {/* AFFECTED HTML */}
      {violation.nodes?.map((node, idx) => (
        <div key={idx} className="mt-4">
          <p className="text-xs font-semibold text-gray-600 mb-1">
            Affected HTML
          </p>

          <pre className="language-markup max-w-full overflow-x-auto rounded-lg bg-gray-900 text-gray-100 p-3 text-xs whitespace-pre-wrap break-words">
            <code>{node.html}</code>
          </pre>
        </div>
      ))}
    </div>
  );
}

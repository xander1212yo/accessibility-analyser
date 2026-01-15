import React, { useState } from "react";
import axios from "axios";

export default function ScanForm({ onStart, onComplete, onError }) {
  const [url, setUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!url.startsWith("http")) {
      onError("Please enter a valid URL (https://...)");
      return;
    }

    onStart();
    try {
      const res = await axios.post("http://localhost:5000/scan", { url });
      if (res.data.success) onComplete(res.data);
      else onError(res.data.error);
    } catch (err) {
      onError(err.message);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="glass rounded-2xl p-8 shadow-xl"
    >
      <h2 className="text-2xl font-bold mb-1">
        Scan a Website
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        Enter any public website URL to analyze accessibility issues
      </p>

      <div className="flex gap-4">
        <input
          type="text"
          placeholder="https://example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="flex-1 rounded-xl px-4 py-3 border focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-900"
        />

        <button
          type="submit"
          className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 hover:scale-105 transition"
        >
          Scan
        </button>
      </div>
    </form>
  );
}

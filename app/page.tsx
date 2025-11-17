"use client";
import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [mode, setMode] = useState("text");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
  setLoading(true);
  try {
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    });

    const data = await res.json();
    console.log("API response:", data); // Add this line
    setResult(data.result);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};



  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-black">AI Generator</h1>
      <input
        type="text"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter your prompt..."
        className="w-full max-w-md p-2 border rounded text-black"
      />
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setMode("text")}
          className={`px-3 py-1 rounded border ${
            mode === "text" ? "bg-blue-600 text-white" : "bg-white"
          }`}
        >
          Text
        </button>
        <button
          onClick={() => setMode("image")}
          className={`px-3 py-1 rounded border ${
            mode === "image" ? "bg-blue-600 text-white" : "bg-white"
          }`}
        >
          Image
        </button>
      </div>
      <button
        onClick={handleGenerate}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        {loading ? "Generating..." : "Generate"}
      </button>

      {result && (
        <div className="mt-6">
          {result.imageUrl ? (
            <img src={result.imageUrl} alt="Generated" className="rounded shadow-lg" />
          ) : (
            <p className="text-gray-700">{result}</p>
          )}
        </div>
      )}
    </div>
  );
}
{
  //<h1 className="text-4xl font-bold text-blue-600">Hello Tailwind!</h1>
}
  



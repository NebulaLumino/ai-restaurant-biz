"use client";
import { useState } from "react";
const TYPES = ["Casual Dining","Fine Dining","Fast Casual","Cafe/Bistro","Food Truck","Bar & Grill","Ethnic Restaurant","Farm-to-Table","Ghost Kitchen","Pop-Up"];
export default function RestaurantBizPage() {
  const [concept, setConcept] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("Casual Dining");
  const [seats, setSeats] = useState("50");
  const [menuItems, setMenuItems] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const handleGenerate = async () => {
    if (!concept.trim()) { setError("Please enter a restaurant concept."); return; }
    setLoading(true); setError(""); setOutput("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ concept, location, type, seats, menuItems }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOutput(data.output);
    } catch (err: any) { setError(err.message); } finally { setLoading(false); }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3" style={{ color: "hsl(90, 70%, 50%)" }}>AI Restaurant Business Plan & Menu Analyzer</h1>
          <p className="text-gray-400 text-lg">Generate a full restaurant business plan with menu costing, plate margins, and profitability analysis</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Restaurant Concept *</label>
              <textarea value={concept} onChange={(e) => setConcept(e.target.value)} placeholder="e.g. A modern Italian trattoria with seasonal Californian ingredients..." rows={3} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-lime-500 resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Location</label>
              <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. San Francisco, CA" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-lime-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Restaurant Type</label>
              <select value={type} onChange={(e) => setType(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-lime-500">
                {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Seating Capacity</label>
              <select value={seats} onChange={(e) => setSeats(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-lime-500">
                {["20","30","50","75","100","150","200+"].map((s) => <option key={s} value={s}>{s} seats</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Menu Items (one per line)</label>
              <textarea value={menuItems} onChange={(e) => setMenuItems(e.target.value)} placeholder="e.g. Ribeye Steak $42&#10;Margherita Pizza $18&#10;Caesar Salad $14" rows={4} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-lime-500 resize-none" />
            </div>
            <button onClick={handleGenerate} disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90 active:scale-95 disabled:opacity-50" style={{ backgroundColor: "hsl(90, 70%, 50%)" }}>{loading ? "Generating Plan..." : "Generate Business Plan"}</button>
            {error && <p className="text-red-400 text-sm">{error}</p>}
          </div>
          <div className="lg:col-span-2">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 min-h-[500px]">
              <h2 className="text-lg font-semibold text-gray-300 mb-4">Restaurant Business Plan</h2>
              {output ? <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: output.replace(/\n/g, "<br>") }} /> : <p className="text-gray-600 italic">Your business plan will appear here...</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

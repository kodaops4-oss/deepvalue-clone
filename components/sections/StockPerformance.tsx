"use client";

import { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import Card from "@/components/ui/Card";

const priceData = [
  { date: "ינו 24", price: 142 }, { date: "פבר 24", price: 148 },
  { date: "מרץ 24", price: 155 }, { date: "אפר 24", price: 151 },
  { date: "מאי 24", price: 163 }, { date: "יונ 24", price: 170 },
  { date: "יול 24", price: 168 }, { date: "אוג 24", price: 175 },
  { date: "ספט 24", price: 182 }, { date: "אוק 24", price: 178 },
  { date: "נוב 24", price: 190 }, { date: "דצמ 24", price: 195 },
  { date: "ינו 25", price: 198 }, { date: "פבר 25", price: 205 },
  { date: "מרץ 25", price: 212 },
];

const timeframes = ["חודש", "3 חודשים", "שנה", "3 שנים"] as const;
const sliceMap = { "חודש": 1, "3 חודשים": 3, "שנה": 12, "3 שנים": 15 };

export default function StockPerformance() {
  const [tf, setTf] = useState<(typeof timeframes)[number]>("שנה");
  const data = priceData.slice(-sliceMap[tf]);
  const currentPrice = 212.40;
  const dailyChange = 3.20;
  const dailyPct = 1.53;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "מחיר נוכחי", value: `₪${currentPrice}` },
          { label: "שינוי יומי", value: `+₪${dailyChange}`, sub: `+${dailyPct}%`, color: "text-positive" },
          { label: "שווי שוק", value: "₪4.2B" },
          { label: "מחזור יומי", value: "₪18.5M" },
        ].map((s) => (
          <Card key={s.label} hover={false}>
            <div className="text-xs text-muted">{s.label}</div>
            <div className={`text-xl font-bold ${s.color || "text-white"}`}>{s.value}</div>
            {s.sub && <div className="text-xs text-positive">{s.sub}</div>}
          </Card>
        ))}
      </div>

      <Card>
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <h3 className="text-lg font-bold text-white">גרף מניה</h3>
          <div className="flex gap-2">
            {timeframes.map((t) => (
              <button
                key={t}
                onClick={() => setTf(t)}
                className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                  tf === t ? "bg-accent text-white" : "bg-surface-light text-muted hover:text-white"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="priceGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#243351" />
            <XAxis dataKey="date" stroke="#8896b0" />
            <YAxis stroke="#8896b0" domain={["dataMin - 10", "dataMax + 10"]} />
            <Tooltip contentStyle={{ backgroundColor: "#111d33", border: "1px solid #243351", borderRadius: 8, color: "#e8edf5" }} />
            <Area type="monotone" dataKey="price" name="מחיר (₪)" stroke="#3b82f6" strokeWidth={2} fill="url(#priceGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}

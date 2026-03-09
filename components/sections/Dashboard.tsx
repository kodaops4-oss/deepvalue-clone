"use client";

import { useState } from "react";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import Card from "@/components/ui/Card";

const yearlyData = [
  { year: "2018", revenue: 420, grossProfit: 189, operatingProfit: 84 },
  { year: "2019", revenue: 485, grossProfit: 218, operatingProfit: 97 },
  { year: "2020", revenue: 510, grossProfit: 230, operatingProfit: 87 },
  { year: "2021", revenue: 620, grossProfit: 279, operatingProfit: 124 },
  { year: "2022", revenue: 740, grossProfit: 340, operatingProfit: 155 },
  { year: "2023", revenue: 830, grossProfit: 382, operatingProfit: 174 },
  { year: "2024", revenue: 950, grossProfit: 437, operatingProfit: 209 },
  { year: "2025", revenue: 1050, grossProfit: 483, operatingProfit: 241 },
];

const ranges = ["5 שנים", "10 שנים", "הכל"] as const;
const rangeMap = { "5 שנים": 5, "10 שנים": 10, "הכל": 30 };

export default function Dashboard() {
  const [range, setRange] = useState<(typeof ranges)[number]>("הכל");
  const data = yearlyData.slice(-rangeMap[range]);

  return (
    <div className="space-y-6">
      <div className="flex gap-2 flex-wrap">
        {ranges.map((r) => (
          <button
            key={r}
            onClick={() => setRange(r)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              range === r ? "bg-accent text-white" : "bg-surface-light text-muted hover:text-white"
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-bold text-white mb-4">הכנסות (מיליוני ₪)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#243351" />
              <XAxis dataKey="year" stroke="#8896b0" />
              <YAxis stroke="#8896b0" />
              <Tooltip contentStyle={{ backgroundColor: "#111d33", border: "1px solid #243351", borderRadius: 8, color: "#e8edf5" }} />
              <Bar dataKey="revenue" name="הכנסות" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="text-lg font-bold text-white mb-4">רווחיות (מיליוני ₪)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#243351" />
              <XAxis dataKey="year" stroke="#8896b0" />
              <YAxis stroke="#8896b0" />
              <Tooltip contentStyle={{ backgroundColor: "#111d33", border: "1px solid #243351", borderRadius: 8, color: "#e8edf5" }} />
              <Legend />
              <Line type="monotone" dataKey="grossProfit" name="רווח גולמי" stroke="#22c55e" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="operatingProfit" name="רווח תפעולי" stroke="#f59e0b" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "הכנסות 2025", value: "₪1.05B", change: "+10.5%" },
          { label: "רווח גולמי", value: "₪483M", change: "+10.5%" },
          { label: "רווח תפעולי", value: "₪241M", change: "+15.3%" },
          { label: "מרווח תפעולי", value: "23.0%", change: "+1.0pp" },
        ].map((s) => (
          <Card key={s.label} hover={false}>
            <div className="text-xs text-muted mb-1">{s.label}</div>
            <div className="text-xl font-bold text-white">{s.value}</div>
            <div className="text-xs text-positive mt-1">{s.change}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}

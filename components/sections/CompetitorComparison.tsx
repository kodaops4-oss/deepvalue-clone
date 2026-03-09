"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import Card from "@/components/ui/Card";

const compData = [
  { name: "דיפ-ואליו", PE: 18.5, PB: 3.2, EVEBITDA: 12.4 },
  { name: "טק-סולושנס", PE: 22.1, PB: 4.1, EVEBITDA: 15.2 },
  { name: "דאטה-פרו", PE: 15.8, PB: 2.8, EVEBITDA: 10.9 },
  { name: "קלאוד-ויז'ן", PE: 28.3, PB: 5.6, EVEBITDA: 18.7 },
  { name: "סייבר-טק", PE: 20.0, PB: 3.8, EVEBITDA: 14.1 },
];

const tooltipStyle = { backgroundColor: "#111d33", border: "1px solid #243351", borderRadius: 8, color: "#e8edf5" };

export default function CompetitorComparison() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {([
          { key: "PE", label: "P/E מכפיל רווח", color: "#3b82f6" },
          { key: "PB", label: "P/B מכפיל הון", color: "#22c55e" },
          { key: "EVEBITDA", label: "EV/EBITDA", color: "#f59e0b" },
        ] as const).map((metric) => (
          <Card key={metric.key}>
            <h3 className="text-sm font-bold text-white mb-3">{metric.label}</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={compData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#243351" />
                <XAxis type="number" stroke="#8896b0" />
                <YAxis dataKey="name" type="category" stroke="#8896b0" width={80} tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey={metric.key} name={metric.label} fill={metric.color} radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        ))}
      </div>

      <Card>
        <h3 className="text-lg font-bold text-white mb-4">השוואה מקיפה</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-right py-3 px-2 text-muted font-medium">חברה</th>
                <th className="text-center py-3 px-2 text-muted font-medium">P/E</th>
                <th className="text-center py-3 px-2 text-muted font-medium">P/B</th>
                <th className="text-center py-3 px-2 text-muted font-medium">EV/EBITDA</th>
                <th className="text-center py-3 px-2 text-muted font-medium">שווי שוק</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "דיפ-ואליו", pe: "18.5", pb: "3.2", ev: "12.4", cap: "₪4.2B", highlight: true },
                { name: "טק-סולושנס", pe: "22.1", pb: "4.1", ev: "15.2", cap: "₪3.8B" },
                { name: "דאטה-פרו", pe: "15.8", pb: "2.8", ev: "10.9", cap: "₪2.1B" },
                { name: "קלאוד-ויז'ן", pe: "28.3", pb: "5.6", ev: "18.7", cap: "₪5.5B" },
                { name: "סייבר-טק", pe: "20.0", pb: "3.8", ev: "14.1", cap: "₪3.0B" },
              ].map((r) => (
                <tr key={r.name} className={`border-b border-border/50 ${r.highlight ? "bg-accent/5" : ""}`}>
                  <td className="py-3 px-2 font-medium text-white">{r.name}</td>
                  <td className="py-3 px-2 text-center">{r.pe}</td>
                  <td className="py-3 px-2 text-center">{r.pb}</td>
                  <td className="py-3 px-2 text-center">{r.ev}</td>
                  <td className="py-3 px-2 text-center text-accent">{r.cap}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

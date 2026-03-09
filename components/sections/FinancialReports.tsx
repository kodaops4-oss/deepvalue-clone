"use client";

import Card from "@/components/ui/Card";
import SentimentTag from "@/components/ui/SentimentTag";

const reports = [
  {
    title: "דוח שנתי 2024",
    date: "מרץ 2025",
    type: "שנתי",
    hasPdf: true,
    events: [
      { text: "גידול של 14.5% בהכנסות לעומת שנה קודמת", sentiment: "positive" as const, topic: "הכנסות" },
      { text: "שיפור במרווח התפעולי ל-22%", sentiment: "positive" as const, topic: "רווחיות" },
      { text: "עלייה בהוצאות מו\"פ ל-18% מההכנסות", sentiment: "neutral" as const, topic: "מו\"פ" },
    ],
  },
  {
    title: "דוח רבעון 3/2024",
    date: "נובמבר 2024",
    type: "רבעוני",
    hasPdf: true,
    events: [
      { text: "הכנסות רבעוניות שיא של ₪262M", sentiment: "positive" as const, topic: "הכנסות" },
      { text: "ירידה בצבר ההזמנות ב-5%", sentiment: "negative" as const, topic: "צבר" },
      { text: "השלמת רכישת חברת CloudSecure", sentiment: "positive" as const, topic: "רכישות" },
    ],
  },
  {
    title: "דוח רבעון 2/2024",
    date: "אוגוסט 2024",
    type: "רבעוני",
    hasPdf: true,
    events: [
      { text: "הנפקת אג\"ח בהיקף ₪300M", sentiment: "neutral" as const, topic: "מימון" },
      { text: "עלייה בשיעור הנטישה ל-8%", sentiment: "negative" as const, topic: "לקוחות" },
      { text: "פריצה לשוק הגרמני עם 3 לקוחות חדשים", sentiment: "positive" as const, topic: "צמיחה" },
    ],
  },
  {
    title: "דוח שנתי 2023",
    date: "מרץ 2024",
    type: "שנתי",
    hasPdf: true,
    events: [
      { text: "גידול של 12.2% בהכנסות", sentiment: "positive" as const, topic: "הכנסות" },
      { text: "חלוקת דיבידנד של ₪1.20 למניה", sentiment: "positive" as const, topic: "דיבידנד" },
      { text: "עלייה בחוב נטו ל-₪850M", sentiment: "negative" as const, topic: "מאזן" },
    ],
  },
];

export default function FinancialReports() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {reports.map((report) => (
        <Card key={report.title}>
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-white">{report.title}</h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-muted">{report.date}</span>
                <span className="text-xs bg-accent/20 text-accent px-2 py-0.5 rounded">{report.type}</span>
              </div>
            </div>
            {report.hasPdf && (
              <div className="flex items-center gap-1 text-accent text-xs bg-accent/10 px-2 py-1 rounded">
                📄 PDF
              </div>
            )}
          </div>
          <div className="space-y-3">
            <div className="text-xs text-muted font-medium mb-2">אירועים מרכזיים (ניתוח AI):</div>
            {report.events.map((event, i) => (
              <div key={i} className="bg-surface-light rounded-lg p-3">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm text-foreground/80 leading-relaxed flex-1">{event.text}</p>
                  <SentimentTag sentiment={event.sentiment} />
                </div>
                <span className="text-xs text-muted mt-1 inline-block">#{event.topic}</span>
              </div>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
}

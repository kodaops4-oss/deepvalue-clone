"use client";

import Card from "@/components/ui/Card";

const statusConfig = {
  completed: { label: "הושלם", bg: "bg-positive/20", text: "text-positive" },
  "in-progress": { label: "בביצוע", bg: "bg-accent/20", text: "text-accent" },
  "in-planning": { label: "בתכנון", bg: "bg-gold/20", text: "text-gold" },
};

const projects = [
  {
    name: "פלטפורמת AI לניתוח נתונים",
    status: "in-progress" as const,
    date: "צפי השלמה: Q3 2026",
    desc: "פיתוח פלטפורמה מבוססת בינה מלאכותית לניתוח נתונים פיננסיים בזמן אמת. השקעה כוללת: ₪80M.",
    progress: 65,
  },
  {
    name: "מרכז פיתוח פולין",
    status: "in-progress" as const,
    date: "צפי השלמה: Q1 2026",
    desc: "הקמת מרכז פיתוח חדש בורשה עם 150 מהנדסים. צמצום עלויות פיתוח ב-30%.",
    progress: 80,
  },
  {
    name: "השקת מוצר CloudGuard 3.0",
    status: "completed" as const,
    date: "הושלם: ינואר 2025",
    desc: "גרסה חדשה של מוצר אבטחת הענן המוביל. כולל הגנת AI מפני איומים מתקדמים.",
    progress: 100,
  },
  {
    name: "מעבר לארכיטקטורת מיקרו-שירותים",
    status: "completed" as const,
    date: "הושלם: נובמבר 2024",
    desc: "מעבר המוצר המרכזי לארכיטקטורת מיקרו-שירותים. שיפור ביצועים של 40%.",
    progress: 100,
  },
  {
    name: "פריצה לשוק היפני",
    status: "in-planning" as const,
    date: "צפי התחלה: Q2 2026",
    desc: "תוכנית להקמת נציגות ביפן ולהתחיל פעילות מסחרית עם שותף מקומי.",
    progress: 15,
  },
  {
    name: "פלטפורמת SaaS לעסקים קטנים",
    status: "in-planning" as const,
    date: "צפי התחלה: Q4 2026",
    desc: "גרסת SaaS מופשטת למגזר העסקים הקטנים-בינוניים. שוק יעד: ₪500M.",
    progress: 10,
  },
];

export default function KeyProjects() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((p) => {
        const s = statusConfig[p.status];
        return (
          <Card key={p.name}>
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-sm font-bold text-white leading-snug flex-1">{p.name}</h3>
              <span className={`text-xs px-2 py-1 rounded ${s.bg} ${s.text} whitespace-nowrap mr-2`}>{s.label}</span>
            </div>
            <p className="text-xs text-muted leading-relaxed mb-3">{p.desc}</p>
            <div className="mb-2">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted">{p.date}</span>
                <span className="text-accent font-bold">{p.progress}%</span>
              </div>
              <div className="h-2 bg-surface-light rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${p.progress === 100 ? "bg-positive" : "bg-accent"}`}
                  style={{ width: `${p.progress}%` }}
                />
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

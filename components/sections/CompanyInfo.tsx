"use client";

import Card from "@/components/ui/Card";

const activities = [
  { name: "פתרונות תוכנה ארגוניים", pct: 42 },
  { name: "שירותי ענן ותשתיות", pct: 28 },
  { name: "אבטחת מידע", pct: 18 },
  { name: "ייעוץ ושירותים מקצועיים", pct: 12 },
];

const competitors = [
  { name: "טק-סולושנס בע\"מ", marketShare: "22%", strength: "מחיר נמוך" },
  { name: "דאטה-פרו ישראל", marketShare: "15%", strength: "שירות לקוחות" },
  { name: "קלאוד-ויז'ן", marketShare: "10%", strength: "חדשנות" },
];

export default function CompanyInfo() {
  return (
    <div className="space-y-6">
      <Card>
        <h3 className="text-xl font-bold text-white mb-3">תיאור החברה</h3>
        <p className="text-foreground/80 leading-relaxed">
          דיפ-ואליו טכנולוגיות בע&quot;מ היא חברת טכנולוגיה ישראלית מובילה שנוסדה ב-2005. החברה מתמחה בפיתוח פתרונות תוכנה ארגוניים, שירותי ענן ואבטחת מידע. עם למעלה מ-1,200 עובדים ב-8 משרדים ברחבי העולם, החברה משרתת יותר מ-3,000 לקוחות עסקיים בישראל, אירופה וצפון אמריקה. מניית החברה נסחרת בבורסת תל אביב (ת&quot;א: DPVL) ונכללת במדד ת&quot;א-90.
        </p>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-bold text-white mb-4">תחומי פעילות</h3>
          <div className="space-y-3">
            {activities.map((a) => (
              <div key={a.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-foreground/80">{a.name}</span>
                  <span className="text-accent font-bold">{a.pct}%</span>
                </div>
                <div className="h-2 bg-surface-light rounded-full overflow-hidden">
                  <div className="h-full bg-accent rounded-full" style={{ width: `${a.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-bold text-white mb-4">ניתוח תחרות</h3>
          <div className="space-y-3">
            {competitors.map((c) => (
              <div key={c.name} className="flex items-center justify-between bg-surface-light rounded-lg p-3">
                <div>
                  <span className="text-sm font-medium text-white">{c.name}</span>
                  <span className="text-xs text-muted block">יתרון: {c.strength}</span>
                </div>
                <span className="text-accent font-bold text-sm">{c.marketShare}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <h3 className="text-lg font-bold text-white mb-3">אסטרטגיה עסקית</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { title: "צמיחה אורגנית", desc: "הרחבת בסיס הלקוחות ב-20% שנתי דרך חדירה לשווקים חדשים באירופה ובאסיה" },
            { title: "חדשנות טכנולוגית", desc: "השקעת 18% מההכנסות במו\"פ, פיתוח פלטפורמת AI חדשה שתושק ב-2026" },
            { title: "רכישות אסטרטגיות", desc: "רכישת 2-3 חברות בשנה בתחומי ענן ואבטחת מידע להרחבת המוצר" },
          ].map((s) => (
            <div key={s.title} className="bg-surface-light rounded-lg p-4">
              <h4 className="text-accent font-bold text-sm mb-2">{s.title}</h4>
              <p className="text-muted text-xs leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

"use client";

import Card from "@/components/ui/Card";
import RatingBadge from "@/components/ui/RatingBadge";

const risks = [
  {
    category: "סיכוני ריבית ואינפלציה",
    icon: "📈",
    severity: 4,
    color: "border-r-negative",
    description: "עלייה בריבית בנק ישראל ל-4.75% מגדילה את עלויות המימון. חוב נטו של ₪850M עם ריבית משתנה על 40% מהחוב.",
    aiAnalysis: "כל עלייה של 0.25% בריבית מגדילה הוצאות מימון ב-₪8.5M שנתי. החברה מגדרת 60% מהחוב אך החשיפה עדיין משמעותית.",
    financialImpact: "השפעה שנתית מוערכת: -₪34M",
  },
  {
    category: "תחרות גוברת",
    icon: "⚔️",
    severity: 3,
    color: "border-r-gold",
    description: "כניסת שחקנים חדשים מסין ומהודו עם מוצרים במחירים נמוכים ב-30-40%. לחץ על מחירים בשווקים המתפתחים.",
    aiAnalysis: "המתחרים החדשים מתמקדים בפלח השוק הנמוך-בינוני. הפרמיום של החברה מגן על הפלח הגבוה אך השוק הבינוני בסיכון.",
    financialImpact: "שחיקת מרווחים צפויה: 2-3% בשנתיים הקרובות",
  },
  {
    category: "סיכוני סייבר",
    icon: "🔓",
    severity: 4,
    color: "border-r-negative",
    description: "החברה מחזיקה מידע רגיש על 500,000+ לקוחות. דליפת מידע עלולה לגרום לנזק תדמיתי ומשפטי חמור.",
    aiAnalysis: "השקעה שנתית של ₪15M באבטחת מידע. תקן ISO 27001 מעודכן. עם זאת, איומי סייבר הולכים ומתגברים.",
    financialImpact: "עלות תרחיש קיצון: ₪200M+",
  },
  {
    category: "סיכונים רגולטוריים",
    icon: "⚖️",
    severity: 2,
    color: "border-r-positive",
    description: "רגולציה חדשה בתחום הגנת הפרטיות באירופה עלולה להגביל את פעילות איסוף הנתונים ולהגדיל עלויות ציות.",
    aiAnalysis: "החברה כבר עומדת ב-GDPR ובתקנות ישראליות. ההתאמה לרגולציה חדשה צפויה לעלות ₪5-8M חד-פעמי.",
    financialImpact: "עלות ציות שנתית נוספת: ₪3M",
  },
];

export default function RiskAnalysis() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {risks.map((risk) => (
        <Card key={risk.category} className={`border-r-4 ${risk.color}`}>
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{risk.icon}</span>
              <div>
                <h3 className="text-lg font-bold text-white">{risk.category}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-muted">חומרה:</span>
                  <RatingBadge rating={risk.severity} />
                </div>
              </div>
            </div>
          </div>
          <p className="text-foreground/80 text-sm mb-4 leading-relaxed">{risk.description}</p>
          <div className="bg-accent/10 border border-accent/20 rounded-lg p-3 mb-3">
            <span className="text-accent text-xs font-bold">🤖 ניתוח AI</span>
            <p className="text-sm text-muted mt-1 leading-relaxed">{risk.aiAnalysis}</p>
          </div>
          <div className="bg-negative-bg rounded-lg px-3 py-2">
            <span className="text-xs text-negative font-medium">{risk.financialImpact}</span>
          </div>
        </Card>
      ))}
    </div>
  );
}

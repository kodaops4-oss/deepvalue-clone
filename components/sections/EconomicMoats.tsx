"use client";

import Card from "@/components/ui/Card";
import RatingBadge from "@/components/ui/RatingBadge";

const moats = [
  {
    category: "נכסים בלתי מוחשיים",
    icon: "🏛️",
    rating: 5,
    description: "החברה מחזיקה ביותר מ-200 פטנטים רשומים בתחום הטכנולוגיה הרפואית, המעניקים לה הגנה משפטית חזקה ויתרון תחרותי משמעותי.",
    aiAnalysis: "הפטנטים מכסים טכנולוגיות ליבה קריטיות שקשה לשכפל. תוקף הפטנטים המרכזיים עד 2035, מה שמבטיח יתרון לטווח ארוך.",
    financialImpact: "הכנסות מרישוי פטנטים: ₪45M בשנה",
  },
  {
    category: "מותג חזק",
    icon: "⭐",
    rating: 4,
    description: "מותג מוביל בישראל עם מודעות צרכנית של 87%. נוכחות חזקה ב-15 מדינות. המותג משויך לאיכות ואמינות.",
    aiAnalysis: "כוח המותג מאפשר לחברה לגבות פרמיית מחיר של 15-20% ביחס למתחרים. נאמנות לקוחות גבוהה עם שיעור שימור של 92%.",
    financialImpact: "פרמיית מותג מוערכת: ₪120M",
  },
  {
    category: "עלויות מעבר גבוהות",
    icon: "🔒",
    rating: 4,
    description: "לקוחות עסקיים משלבים את המוצר בתהליכי הייצור שלהם. מעבר למתחרה דורש 6-12 חודשי הטמעה ועלות של מאות אלפי שקלים.",
    aiAnalysis: "שיעור נטישת לקוחות עסקיים עומד על 3% בלבד בשנה. חוזים ארוכי טווח (3-5 שנים) מבטיחים יציבות הכנסות.",
    financialImpact: "ערך חיי לקוח ממוצע: ₪2.5M",
  },
  {
    category: "יתרון עלות",
    icon: "📉",
    rating: 3,
    description: "יתרונות לגודל בייצור מאפשרים עלות יחידה נמוכה ב-25% מהמתחרים הקטנים. מפעלים ממוכנים בישראל ובאירופה.",
    aiAnalysis: "היתרון צפוי להתחזק עם פתיחת מפעל חדש בפולין ב-2026. השקעות בטכנולוגיית ייצור מתקדמת ממשיכות להוריד עלויות.",
    financialImpact: "חיסכון שנתי מיתרון לגודל: ₪35M",
  },
];

export default function EconomicMoats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {moats.map((moat) => (
        <Card key={moat.category}>
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{moat.icon}</span>
              <div>
                <h3 className="text-lg font-bold text-white">{moat.category}</h3>
                <RatingBadge rating={moat.rating} />
              </div>
            </div>
          </div>
          <p className="text-foreground/80 text-sm mb-4 leading-relaxed">{moat.description}</p>
          <div className="bg-accent/10 border border-accent/20 rounded-lg p-3 mb-3">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-accent text-xs font-bold">🤖 ניתוח AI</span>
            </div>
            <p className="text-sm text-muted leading-relaxed">{moat.aiAnalysis}</p>
          </div>
          <div className="bg-surface-light rounded-lg px-3 py-2">
            <span className="text-xs text-gold font-medium">{moat.financialImpact}</span>
          </div>
        </Card>
      ))}
    </div>
  );
}

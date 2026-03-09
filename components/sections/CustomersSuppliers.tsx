"use client";

import Card from "@/components/ui/Card";
import RatingBadge from "@/components/ui/RatingBadge";

const customers = [
  { name: "בנק הפועלים", country: "🇮🇱", sector: "פיננסים", moat: 4, risk: 2, desc: "לקוח אנכור מאז 2012. חוזה רב-שנתי לפתרונות סייבר ותשתיות ענן." },
  { name: "סימנס AG", country: "🇩🇪", sector: "תעשייה", moat: 5, risk: 1, desc: "שותפות אסטרטגית לפיתוח פתרונות IoT. הכנסות שנתיות: ₪45M." },
  { name: "Tesco PLC", country: "🇬🇧", sector: "קמעונאות", moat: 3, risk: 3, desc: "מערכת ניהול שרשרת אספקה. חוזה חדש שנחתם ב-2024." },
];

const suppliers = [
  { name: "Amazon AWS", country: "🇺🇸", sector: "ענן", moat: 5, risk: 3, desc: "ספק תשתיות ענן מרכזי. 60% מעומסי העבודה. עלות שנתית: ₪35M." },
  { name: "TSMC", country: "🇹🇼", sector: "מוליכים למחצה", moat: 5, risk: 4, desc: "ספק שבבים ייעודיים למוצרי החומרה. זמני אספקה: 12-16 שבועות." },
  { name: "אלביט מערכות", country: "🇮🇱", sector: "ביטחון", moat: 4, risk: 2, desc: "שיתוף פעולה בתחום אבטחת מידע צבאית ואזרחית." },
];

function EntitySection({ title, entities }: { title: string; entities: typeof customers }) {
  return (
    <div>
      <h3 className="text-lg font-bold text-white mb-4">{title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {entities.map((e) => (
          <Card key={e.name}>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">{e.country}</span>
              <div>
                <h4 className="font-bold text-white text-sm">{e.name}</h4>
                <span className="text-xs bg-accent/20 text-accent px-2 py-0.5 rounded">{e.sector}</span>
              </div>
            </div>
            <p className="text-xs text-muted leading-relaxed mb-3">{e.desc}</p>
            <div className="flex justify-between">
              <div>
                <span className="text-xs text-muted block mb-0.5">חפיר</span>
                <RatingBadge rating={e.moat} size="sm" />
              </div>
              <div>
                <span className="text-xs text-muted block mb-0.5">סיכון</span>
                <RatingBadge rating={e.risk} size="sm" />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default function CustomersSuppliers() {
  return (
    <div className="space-y-8">
      <EntitySection title="לקוחות מרכזיים" entities={customers} />
      <EntitySection title="ספקים מרכזיים" entities={suppliers} />
    </div>
  );
}

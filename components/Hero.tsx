import SentimentTag from "@/components/ui/SentimentTag";
import RatingBadge from "@/components/ui/RatingBadge";

export default function Hero() {
  return (
    <section className="relative pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/30 via-background to-background" />
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute top-40 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        {/* Company Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <SentimentTag sentiment="positive" label="המלצת קנייה" />
            <RatingBadge rating={4} size="lg" />
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4">
            אפל <span className="text-accent">AAPL</span>
          </h1>
          <p className="text-xl text-muted max-w-2xl mx-auto mb-6">
            ניתוח מעמיק של Apple Inc. — חפירים כלכליים, סיכונים, דוחות כספיים ותחרות
          </p>

          {/* Price Display */}
          <div className="inline-flex items-center gap-6 bg-surface/80 backdrop-blur rounded-2xl border border-border px-8 py-4">
            <div>
              <p className="text-4xl font-bold text-white">$178.72</p>
              <p className="text-sm text-muted">מחיר נוכחי</p>
            </div>
            <div className="h-12 w-px bg-border" />
            <div>
              <p className="text-2xl font-bold text-positive">+2.34%</p>
              <p className="text-sm text-muted">שינוי יומי</p>
            </div>
            <div className="h-12 w-px bg-border" />
            <div>
              <p className="text-2xl font-bold text-white">$2.8T</p>
              <p className="text-sm text-muted">שווי שוק</p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {[
            { label: "ציון חפירים", value: "4/5", color: "text-gold" },
            { label: "רמת סיכון", value: "נמוכה", color: "text-positive" },
            { label: 'מכפיל רווח (P/E)', value: "28.5", color: "text-accent" },
            { label: "דיבידנד", value: "0.58%", color: "text-muted" },
          ].map((stat) => (
            <div key={stat.label} className="bg-surface/60 backdrop-blur rounded-xl border border-border p-4 text-center">
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-muted mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

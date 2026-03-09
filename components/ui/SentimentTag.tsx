interface SentimentTagProps {
  sentiment: "positive" | "negative" | "neutral";
  label?: string;
}

const config = {
  positive: { bg: "bg-positive-bg", text: "text-positive", border: "border-positive/30", icon: "▲", defaultLabel: "חיובי" },
  negative: { bg: "bg-negative-bg", text: "text-negative", border: "border-negative/30", icon: "▼", defaultLabel: "שלילי" },
  neutral: { bg: "bg-surface-light", text: "text-muted", border: "border-border", icon: "—", defaultLabel: "ניטרלי" },
};

export default function SentimentTag({ sentiment, label }: SentimentTagProps) {
  const c = config[sentiment];
  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${c.bg} ${c.text} ${c.border}`}>
      <span>{c.icon}</span>
      {label || c.defaultLabel}
    </span>
  );
}

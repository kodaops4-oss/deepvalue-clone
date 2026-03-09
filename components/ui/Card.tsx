interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = "", hover = true }: CardProps) {
  return (
    <div
      className={`bg-surface rounded-xl border border-border p-6 shadow-lg ${
        hover ? "hover:border-accent/40 hover:shadow-accent/5 hover:-translate-y-0.5 transition-all duration-300" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-accent flex items-center justify-center text-white font-bold text-xs">
              DV
            </div>
            <span className="text-sm font-semibold text-white">
              Deep<span className="text-accent">Value</span>
            </span>
          </div>
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} DeepValue — מחקר השקעות מעמיק. כל הזכויות שמורות.
          </p>
          <div className="flex gap-4 text-sm text-muted">
            <a href="#" className="hover:text-white transition-colors">תנאי שימוש</a>
            <a href="#" className="hover:text-white transition-colors">פרטיות</a>
            <a href="#" className="hover:text-white transition-colors">צור קשר</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

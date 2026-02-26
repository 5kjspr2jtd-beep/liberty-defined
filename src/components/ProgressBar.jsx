export default function ProgressBar({ completed, total }) {
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2 font-mono text-xs tracking-wider">
        <span className="text-text-secondary">PROGRESS</span>
        <span className="text-gold">
          {completed}/{total} &middot; {pct}%
        </span>
      </div>
      <div className="w-full h-1.5 bg-dark-border rounded-full overflow-hidden">
        <div
          className="h-full bg-gold rounded-full transition-all duration-700 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export default function GlassCard({ title, subtitle, onClick }) {
  return (
    <button className="glass-card" onClick={onClick}>
      <span className="card-kicker">{subtitle}</span>
      <span className="card-title">{title}</span>
      <span className="card-arrow">↗</span>
    </button>
  );
}

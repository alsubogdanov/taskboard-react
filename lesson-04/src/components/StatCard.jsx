export default function StatCard({ label, value, note }) {
  return (
    <div className="stat">
      <p className="stat__label">{label}</p>
      <p className="d-flex aic g4 mt1">
        <span className="stat__num">{value}</span>
        <span className="stat__note">{note}</span>
      </p>
    </div>
  );
}

export default function Kpi({ label, value }) {
  return (
    <div className="card kpi p-3 text-center">
      <div className="kpi-value">{value}</div>
      <div className="kpi-label">{label}</div>
    </div>
  );
}

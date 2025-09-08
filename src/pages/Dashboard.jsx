import Kpi from "../shared/kpi.jsx";

export default function Dashboard() {
  const KPIS = [
    { label: "Total Invoices", value: 135 },
    { label: "Unpaid", value: 35 },
    { label: "Paid", value: 85 },
    { label: "Pending", value: 15 },
  ];

  return (
    <div>
      <div className="row g-3 mb-4">
        {KPIS.map((k) => (
          <div key={k.label} className="col-6 col-md-3">
            <Kpi {...k} />
          </div>
        ))}
      </div>

      <div className="card p-3">
        <h5 className="mb-3">Quick Actions</h5>
        <div className="d-flex gap-2 flex-wrap">
          <a className="btn btn-outline-primary" href="/invoices/new">New Invoice</a>
          <a className="btn btn-outline-secondary" href="/clients">Clients</a>
          <a className="btn btn-outline-secondary" href="/products">Products</a>
        </div>
      </div>
    </div>
  );
}

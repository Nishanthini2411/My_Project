import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import dayjs from "dayjs";
import { api } from "../services/api"; // if you already wired backend

export default function Invoices() {
  const [rows, setRows] = useState([]);
  const [q, setQ] = useState("");

  useEffect(() => {
    // Replace with your real API; fallback to demo data if needed
    api.get("/invoices").then(({data}) => setRows(data || [])).catch(() => {
      setRows([
        { id: "INV101", client: "Harshi", address: "Colombo", date: "2025-08-02", amount: 125000, status: "Paid" },
        { id: "INV102", client: "Nisha",  address: "Colombo", date: "2025-08-03", amount:  45000, status: "Pending" },
        { id: "INV103", client: "Ann",    address: "Colombo", date: "2025-08-02", amount: 125000, status: "Unpaid" },
        { id: "INV104", client: "Kavi",   address: "Colombo", date: "2025-08-03", amount:  45000, status: "Pending" },
      ]);
    });
  }, []);

  const filtered = useMemo(
    () => rows.filter(r =>
      (r.id + r.client + r.address + r.status).toLowerCase().includes(q.toLowerCase())
    ), [rows, q]
  );

  async function setStatus(id, status) {
    try {
      await api.put(`/invoices/${id}`, { status });
      setRows(rs => rs.map(r => r.id === id ? { ...r, status } : r));
    } catch {
      setRows(rs => rs.map(r => r.id === id ? { ...r, status } : r));
    }
  }

  const fmt = new Intl.NumberFormat("en-LK", { style: "currency", currency: "LKR" });

  return (
    <div className="card p-3">
      <div className="d-flex gap-2 mb-3 align-items-center flex-wrap">
        <h5 className="mb-0">Invoices</h5>
        <div className="ms-auto d-flex gap-2">
          <input className="form-control" placeholder="Search" value={q} onChange={(e)=>setQ(e.target.value)} />
          <Link to="/invoices/new" className="btn btn-primary">New Invoice</Link>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-hover align-middle">
          <thead>
            <tr>
              <th>Invoice</th>
              <th>Client</th>
              <th>Status</th>
              <th>Date</th>
              <th>Address</th>
              <th className="text-end">Amount</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(r => (
              <tr key={r.id}>
                <td><Link to={`/invoices/${r.id}`} className="fw-semibold">{r.id}</Link></td>
                <td>{r.client}</td>
                <td>
                  <span className={`badge rounded-pill status-${(r.status||'').toLowerCase()}`}>
                    {r.status}
                  </span>
                </td>
                <td>{r.date ? dayjs(r.date).format("DD/MM/YYYY") : "-"}</td>
                <td className="text-truncate" style={{maxWidth:220}}>{r.address}</td>
                <td className="text-end">{fmt.format(r.amount || 0)}</td>
                <td className="text-end">
                  <div className="btn-group">
                    <button className="btn btn-sm btn-outline-secondary" onClick={()=>setStatus(r.id, "Paid")}>Mark Paid</button>
                    <button className="btn btn-sm btn-outline-secondary" onClick={()=>setStatus(r.id, "Pending")}>Pending</button>
                    <button className="btn btn-sm btn-outline-secondary" onClick={()=>setStatus(r.id, "Unpaid")}>Unpaid</button>
                  </div>
                </td>
              </tr>
            ))}
            {!filtered.length && (
              <tr>
                <td colSpan="7" className="text-center text-muted py-4">No invoices found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

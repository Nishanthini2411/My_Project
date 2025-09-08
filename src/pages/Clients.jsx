import { useMemo, useState } from "react";

const INIT = [
  { id: 1, name: "Nisha",  email: "nisha@gmail.com",  phone: "9456733526", address: "Jaffna",        created: "2025-08-02" },
  { id: 2, name: "Ann",    email: "ann@gmail.com",    phone: "9453674922", address: "Kilinochchi",   created: "2025-08-03" },
  { id: 3, name: "Diluja", email: "dilu@gmail.com",   phone: "9456871234", address: "Jaffna",        created: "2025-08-04" },
  { id: 4, name: "Judshi", email: "jud@gmail.com",    phone: "9435627818", address: "Kilinochchi",   created: "2025-08-05" },
];

export default function Clients(){
  const [rows, setRows] = useState(INIT);
  const [q, setQ] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "" });
  const set = (k) => (e) => setForm((f)=>({ ...f, [k]: e.target.value }));
  const filtered = useMemo(
    () => rows.filter(r => (r.name+r.email+r.phone+r.address).toLowerCase().includes(q.toLowerCase())),
    [rows, q]
  );

  function add(e){
    e.preventDefault();
    const id = rows.length+1;
    setRows(rs => [...rs, { id, created: new Date().toISOString().slice(0,10), ...form }]);
    setForm({ name: "", email: "", phone: "", address: "" });
  }

  return (
    <div className="row g-3">
      <div className="col-12 col-lg-7">
        <div className="card p-3">
          <div className="d-flex align-items-center mb-3 gap-2 flex-wrap">
            <h5 className="mb-0">Client Information</h5>
            <input className="form-control ms-auto w-auto" placeholder="Search" value={q} onChange={(e)=>setQ(e.target.value)} />
            <div className="badge bg-light text-dark">Total Client {rows.length}</div>
          </div>
          <div className="table-responsive">
            <table className="table">
              <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Address</th><th>Create Date</th></tr></thead>
              <tbody>
                {filtered.map(r => (
                  <tr key={r.id}><td>{r.name}</td><td>{r.email}</td><td>{r.phone}</td><td>{r.address}</td><td>{r.created}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="col-12 col-lg-5">
        <div className="card p-3">
          <h5 className="mb-3">Add Client</h5>
          <form className="row g-2" onSubmit={add}>
            <div className="col-12"><label className="form-label">Name</label><input className="form-control" value={form.name} onChange={set("name")} required/></div>
            <div className="col-12"><label className="form-label">Email</label><input className="form-control" type="email" value={form.email} onChange={set("email")} required/></div>
            <div className="col-6"><label className="form-label">Phone</label><input className="form-control" value={form.phone} onChange={set("phone")} required/></div>
            <div className="col-6"><label className="form-label">Address</label><input className="form-control" value={form.address} onChange={set("address")} required/></div>
            <div className="col-12"><button className="btn btn-primary w-100">Create</button></div>
          </form>
        </div>
      </div>
    </div>
  );
}

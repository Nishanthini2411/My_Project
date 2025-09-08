import { useMemo, useState } from "react";

const INIT = [
  { id: "T145", brandName: "iPhone",  brandSeries: "16 Pro Max", unitPrice: 200000, quantity: 40 },
  { id: "T245", brandName: "Samsung", brandSeries: "Galaxy S25", unitPrice: 150000, quantity: 55 },
  { id: "T170", brandName: "iPhone",  brandSeries: "13 Pro",     unitPrice: 125000, quantity: 10 },
];

export default function Products(){
  const [rows, setRows] = useState(INIT);
  const [q, setQ] = useState("");
  const [form, setForm] = useState({ id: "", brandName: "", brandSeries:"", unitPrice:"", quantity:"" });
  const set = (k) => (e) => setForm((f)=>({ ...f, [k]: e.target.value }));
  const filtered = useMemo(
    () => rows.filter(r => (r.id+r.brandName+r.brandSeries).toLowerCase().includes(q.toLowerCase())),
    [rows, q]
  );

  function add(e){
    e.preventDefault();
    setRows(rs => [...rs, {
      id: form.id,
      brandName: form.brandName,
      brandSeries: form.brandSeries,
      unitPrice: Number(form.unitPrice||0),
      quantity: Number(form.quantity||0)
    }]);
    setForm({ id: "", brandName:"", brandSeries:"", unitPrice:"", quantity:"" });
  }

  return (
    <div className="row g-3">
      <div className="col-12 col-lg-7">
        <div className="card p-3">
          <div className="d-flex align-items-center mb-3 gap-2">
            <h5 className="mb-0">Product Overview</h5>
            <input className="form-control ms-auto w-auto" placeholder="Search" value={q} onChange={(e)=>setQ(e.target.value)} />
          </div>
          <div className="table-responsive">
            <table className="table">
              <thead><tr><th>Product Id</th><th>Brand Name</th><th>Brand Series</th><th className="text-end">Unit Price</th><th className="text-end">Quantity</th></tr></thead>
              <tbody>
                {filtered.map(r => (
                  <tr key={r.id}>
                    <td>{r.id}</td><td>{r.brandName}</td><td>{r.brandSeries}</td>
                    <td className="text-end">{r.unitPrice.toLocaleString()}</td>
                    <td className="text-end">{r.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="col-12 col-lg-5">
        <div className="card p-3">
          <h5 className="mb-3">Add Product</h5>
          <form className="row g-2" onSubmit={add}>
            <div className="col-6"><label className="form-label">Product Id</label><input className="form-control" value={form.id} onChange={set("id")} required/></div>
            <div className="col-6"><label className="form-label">Brand Name</label><input className="form-control" value={form.brandName} onChange={set("brandName")} required/></div>
            <div className="col-12"><label className="form-label">Brand Series</label><input className="form-control" value={form.brandSeries} onChange={set("brandSeries")} required/></div>
            <div className="col-6"><label className="form-label">Unit Price</label><input className="form-control" type="number" value={form.unitPrice} onChange={set("unitPrice")} required/></div>
            <div className="col-6"><label className="form-label">Quantity</label><input className="form-control" type="number" value={form.quantity} onChange={set("quantity")} required/></div>
            <div className="col-12"><button className="btn btn-primary w-100">Add</button></div>
          </form>
        </div>
      </div>
    </div>
  );
}

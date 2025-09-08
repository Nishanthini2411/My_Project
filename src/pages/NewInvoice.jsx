import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { nanoid } from "nanoid";

export default function NewInvoice(){
  const nav = useNavigate();
  const [meta, setMeta] = useState({
    invoiceNumber: "", invoiceDate: "", dueDate: "",
    discount: 0, tax: 0, name:"", email:"", phone:"", address:""
  });
  const [items, setItems] = useState([
    { id:"T145", name:"Samsung Galaxy S25 Edge", qty:2, price:200000 }
  ]);

  const totals = useMemo(()=>{
    const sub = items.reduce((s,x)=> s + x.qty * x.price, 0);
    const disc = Number(meta.discount||0);
    const tx = Number(meta.tax||0);
    const net = sub - disc + tx;
    return { sub, disc, tx, net };
  }, [items, meta.discount, meta.tax]);

  function addItem(){ setItems(a => [...a, { id:"", name:"", qty:1, price:0 }]); }
  function update(i, k, v){ setItems(a => a.map((it,idx)=> idx===i? {...it, [k]:v}:it)); }
  function remove(i){ setItems(a => a.filter((_,idx)=> idx!==i)); }
  const set = (k) => (e) => setMeta((m)=>({ ...m, [k]: e.target.value }));

  function generate(e){
    e.preventDefault();
    const invId = meta.invoiceNumber || `INV-${nanoid(6).toUpperCase()}`;
    sessionStorage.setItem("invoice:draft", JSON.stringify({ id: invId, meta, items, totals }));
    nav(`/invoices/${invId}`);
  }

  return (
    <form className="card p-3" onSubmit={generate}>
      <h5 className="mb-3">New Invoice</h5>

      <div className="row g-3">
        <div className="col-md-3">
          <label className="form-label">Invoice Number</label>
          <input className="form-control" value={meta.invoiceNumber} onChange={set("invoiceNumber")} />
        </div>
        <div className="col-md-3">
          <label className="form-label">Invoice date</label>
          <input className="form-control" type="date" value={meta.invoiceDate} onChange={set("invoiceDate")} />
        </div>
        <div className="col-md-3">
          <label className="form-label">Due Date</label>
          <input className="form-control" type="date" value={meta.dueDate} onChange={set("dueDate")} />
        </div>
        <div className="col-md-3">
          <label className="form-label">Tax</label>
          <input className="form-control" type="number" value={meta.tax} onChange={set("tax")} />
        </div>
        <div className="col-md-3">
          <label className="form-label">Discount</label>
          <input className="form-control" type="number" value={meta.discount} onChange={set("discount")} />
        </div>
      </div>

      <hr/>
      <div className="row g-3">
        <div className="col-md-6">
          <h6 className="mb-2">Invoice From</h6>
          <div className="row g-2">
            <div className="col-12"><input className="form-control" placeholder="Smart Mobile Hub" /></div>
            <div className="col-12"><input className="form-control" placeholder="Colombo." /></div>
            <div className="col-6"><input className="form-control" placeholder="Mobile" /></div>
            <div className="col-6"><input className="form-control" placeholder="Email" /></div>
          </div>
        </div>
        <div className="col-md-6">
          <h6 className="mb-2">Invoice To</h6>
          <div className="row g-2">
            <div className="col-12"><input className="form-control" placeholder="Name" value={meta.name} onChange={set("name")} required/></div>
            <div className="col-6"><input className="form-control" placeholder="Email" value={meta.email} onChange={set("email")} /></div>
            <div className="col-6"><input className="form-control" placeholder="Phone" value={meta.phone} onChange={set("phone")} /></div>
            <div className="col-12"><input className="form-control" placeholder="Address" value={meta.address} onChange={set("address")} /></div>
          </div>
        </div>
      </div>

      <hr/>
      <div className="table-responsive">
        <table className="table align-middle">
          <thead><tr><th>Product Id</th><th>Product Name</th><th>Quantity</th><th>Sell Price</th><th>Total Price</th><th></th></tr></thead>
          <tbody>
            {items.map((it, i) => (
              <tr key={i}>
                <td><input className="form-control" value={it.id} onChange={(e)=>update(i, "id", e.target.value)} /></td>
                <td><input className="form-control" value={it.name} onChange={(e)=>update(i, "name", e.target.value)} /></td>
                <td style={{maxWidth:120}}>
                  <input className="form-control" type="number" value={it.qty} onChange={(e)=>update(i, "qty", Number(e.target.value||0))} />
                </td>
                <td style={{maxWidth:180}}>
                  <input className="form-control" type="number" value={it.price} onChange={(e)=>update(i, "price", Number(e.target.value||0))} />
                </td>
                <td className="text-end">{(it.qty*it.price).toLocaleString()}</td>
                <td><button type="button" className="btn btn-sm btn-outline-danger" onClick={()=>remove(i)}>Remove</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button type="button" className="btn btn-outline-secondary" onClick={addItem}>Add Product</button>

      <div className="row g-3 mt-3">
        <div className="col-md-6"></div>
        <div className="col-md-6">
          <div className="card p-3">
            <div className="d-flex"><span>Net Amount</span><span className="ms-auto fw-semibold">{totals.net.toLocaleString()}</span></div>
            <div className="d-flex small text-muted"><span>Discount</span><span className="ms-auto">{totals.disc}</span></div>
            <div className="d-flex small text-muted"><span>Tax</span><span className="ms-auto">{totals.tx}</span></div>
          </div>
        </div>
      </div>

      <div className="mt-3 d-flex gap-2">
        <Link to="/invoices" className="btn btn-light">Cancel</Link>
        <button className="btn btn-primary ms-auto">Generate Invoice</button>
      </div>
    </form>
  );
}

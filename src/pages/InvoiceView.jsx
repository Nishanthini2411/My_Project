import { useParams } from "react-router-dom";

export default function InvoiceView(){
  const { id } = useParams();
  const draft = JSON.parse(sessionStorage.getItem("invoice:draft") || "null");
  const data = draft && draft.id === id ? draft : null;

  function download(){
    window.print(); // simple approach; uses print CSS in app.css
  }

  if(!data) return <div className="alert alert-warning">No invoice data found.</div>;

  const { meta, items, totals } = data;

  return (
    <div className="invoice-paper card p-4">
      <div className="d-flex align-items-center mb-2">
        <h4 className="mb-0">INVOICE</h4>
        <button className="btn btn-outline-primary ms-auto" onClick={download}>Download</button>
      </div>

      <div className="row g-3 small">
        <div className="col-md-6">
          <div className="text-muted">Invoice From</div>
          <div>Smart Mobile Hub</div>
          <div>Colombo</div>
          <div>Mobile: 12345678</div>
          <div>Email: hub@gmail.com</div>
        </div>
        <div className="col-md-6">
          <div className="text-muted">Invoice To</div>
          <div>{meta.name}</div>
          <div>{meta.address}</div>
          <div>Mobile: {meta.phone}</div>
          <div>Email: {meta.email}</div>
        </div>
      </div>

      <hr/>
      <div className="table-responsive">
        <table className="table">
          <thead><tr><th>Product Id</th><th>Product Name</th><th className="text-end">Quantity</th><th className="text-end">Sell Price</th><th className="text-end">Total Price</th></tr></thead>
          <tbody>
            {items.map((it, i) => (
              <tr key={i}>
                <td>{it.id}</td>
                <td>{it.name}</td>
                <td className="text-end">{it.qty}</td>
                <td className="text-end">{it.price.toLocaleString()}</td>
                <td className="text-end">{(it.qty*it.price).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="row g-3">
        <div className="col-md-6"></div>
        <div className="col-md-6">
          <div className="card p-3">
            <div className="d-flex"><span>Net Amount</span><span className="ms-auto fw-semibold">{totals.net.toLocaleString()}</span></div>
            <div className="d-flex small text-muted"><span>Discount</span><span className="ms-auto">{totals.disc}</span></div>
            <div className="d-flex small text-muted"><span>Tax</span><span className="ms-auto">{totals.tx}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

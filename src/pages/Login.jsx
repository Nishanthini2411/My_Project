import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
    adminCode: "",
  });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  function submit(e) {
    e.preventDefault();
    // TODO: replace with real API call
    localStorage.setItem("token", "demo-token");
    localStorage.setItem("user", JSON.stringify({ username: form.email }));
    nav("/");
  }

  return (
    <div className="auth-wrap d-flex align-items-center justify-content-center">
      <form className="card shadow p-4 auth" onSubmit={submit}>
        <h1 className="h4 mb-3 text-center">LOGIN</h1>

        <div className="mb-2">
          <label className="form-label">Email</label>
          <input className="form-control" type="email" value={form.email} onChange={set("email")} required />
        </div>
        <div className="mb-2">
          <label className="form-label">Password</label>
          <input className="form-control" type="password" value={form.password} onChange={set("password")} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Admin Code</label>
          <input className="form-control" value={form.adminCode} onChange={set("adminCode")} />
        </div>

        <button className="btn btn-primary w-100">Login</button>
        <div className="text-center mt-2 small">
          <a href="#">Forgot Password?</a>
        </div>
      </form>
    </div>
  );
}

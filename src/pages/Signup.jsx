import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSignup = () => {
    signup(email, password);
    navigate("/login");
  };

  return (
    <>
      <h1 className="text-center mt-4">Signup</h1>
      <div className="container d-flex justify-content-center">
        <div className="mx-auto align-items-center d-flex flex-column align-content-center p-4 border border-2 rounded shadow" style={{ maxWidth: "400px" }}>
          <div className="mb-2">
            <label htmlFor="email" className="form-label">Email</label>
            <input id="email" className="form-control" placeholder="Email" onChange={e => setEmail(e.target.value)} />
          </div>
          <div className="mb-2">
            <label htmlFor="password" className="form-label">Password</label>
            <input id="password" type="password" className="form-control" placeholder="Password" onChange={e => setPassword(e.target.value)} />
          </div>
          <button onClick={handleSignup} className="btn btn-primary m-2">Signup</button>
          <Link to="/login" className="link-offset-2 link-offset-3-hover link-underline link-underline-opacity-0 link-underline-opacity-75-hover">Login</Link>
        </div>
      </div>
    </>
  );
}

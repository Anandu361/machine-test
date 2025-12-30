import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <div style={{ margin: 0, padding: 0 }}>
      <nav className="navbar navbar-expand-lg bg-dark mb-4" >
        <div className="container-fluid">

          <ul className="navbar-nav mx-auto d-flex align-items-center gap-4">
            <li className="nav-item">
              <Link className="nav-link text-white" to="/add">
                Add Medicine
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-white" to="/medicines">
                Medicines
              </Link>
            </li>

            <li className="nav-item">
              <button
                className="btn btn-link nav-link text-danger"
                onClick={logout}
              >
                Logout
              </button>
            </li>
          </ul>

        </div>
      </nav>
    </div>

  );
}

import { useMedicine } from "../context/MedicineContext";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { useState,useEffect } from "react";

export default function MedicineList() {
  const { medicines, deleteMedicine } = useMedicine();
  const { user } = useAuth();
  const [search, setSearch] = useState("");

  const filtered = medicines.filter(
    m => m.userId === user.id && m.name.toLowerCase().includes(search.toLowerCase())
  );
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filtered.slice(
    startIndex,
    startIndex + itemsPerPage
  );
  useEffect(() => {
  setCurrentPage(1);
}, [search]);



  return (
    <><div></div>
      <div className="container text-center">
        <h2 className="m-4">My Medicines</h2>
      <input placeholder="Search" onChange={e => setSearch(e.target.value)} className="form-control w-25 mx-auto d-block"/>
      <table className="table table-striped table-bordered mt-3 shadow">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Stock</th>
            <th>Created At</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {currentItems.map(m => (
            <tr key={m.id}>
              <td>{m.name}</td>
              <td>{m.stock}</td>
              <td>{m.createdAt}</td>
              <td>
                <Link to={`/edit/${m.id}`} className="btn btn-sm btn-warning me-2">
                  Edit
                </Link>
                <button
                  onClick={() => deleteMedicine(m.id)}
                  className="btn btn-sm btn-danger"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <nav aria-label="Page navigation" className="position-fixed bottom-0 start-50 translate-middle-x bg-white w-100">
        <ul className="pagination justify-content-center">

          <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
            <button
              className="page-link"
              onClick={() => setCurrentPage(p => p - 1)}
            >
              Previous
            </button>
          </li>

          {[...Array(totalPages)].map((_, i) => (
            <li
              key={i}
              className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
            >
              <button
                className="page-link"
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            </li>
          ))}

          <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
            <button
              className="page-link"
              onClick={() => setCurrentPage(p => p + 1)}
            >
              Next
            </button>
          </li>

        </ul>
      </nav>

      </div>

    </>
  );
}

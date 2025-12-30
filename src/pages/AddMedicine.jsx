import { useState } from "react";
import { useMedicine } from "../context/MedicineContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import ErrorModal from "../components/ErrorModal";

export default function AddMedicine() {
  const [name, setName] = useState("");
  const [stock, setStock] = useState("");
  const { addMedicine } = useMedicine();
  const { user } = useAuth();
  const navigate = useNavigate();
  

  const handleAdd = () => {
    try {
      addMedicine({
        id: Date.now(),
        name,
        stock,
        createdAt: new Date().toLocaleString(),
        userId: user.id
      });
      navigate("/medicines");
    } catch (e) {
      setError({ show: true, title: "Add Medicine Failed", message: e.message });
    }
  };

  const [error, setError] = useState({ show: false, title: "", message: "" });
  const closeError = () => setError({ show: false, title: "", message: "" });

  return (
    <>
      <ErrorModal show={error.show} title={error.title} message={error.message} onClose={closeError} />
      <div></div>
      <div className="container">
        <div className="d-flex flex-column align-items-center gap-3">
          <h2>Add Medicine</h2>
          <div>
            <label htmlFor="name" className="form-label">Name</label>
            <input id="name" placeholder="Name" onChange={e => setName(e.target.value)} className="form-control"/>
          </div>
          <div>
            <label htmlFor="stock" className="form-label">Stock</label>
            <input id="stock" placeholder="Stock" onChange={e => setStock(e.target.value)} className="form-control"/>
          </div>
          <button onClick={handleAdd} className="btn btn-primary">Add</button>
        </div>
      </div>
    </>
  );
}

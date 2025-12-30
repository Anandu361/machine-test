import { useParams, useNavigate } from "react-router-dom";
import { useMedicine } from "../context/MedicineContext";
import { useState } from "react";

export default function EditMedicine() {
  const { id } = useParams();
  const { medicines, updateMedicine } = useMedicine();
  const med = medicines.find(m => m.id === Number(id));
  const [name, setName] = useState(med.name);
  const [stock, setStock] = useState(med.stock);
  const navigate = useNavigate();

  const save = () => {
    updateMedicine({ ...med, name, stock });
    navigate("/medicines");
  };

  return (
    <><div></div>
      <div className="container">
        <div className="d-flex flex-column align-items-center gap-3 "><h2>Edit {med.name}</h2>
          <div>
            <label htmlFor="name" className="form-label">Name:</label>
            <input id="name" className="form-control" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div>
            <label htmlFor="stock" className="form-label">Stock:</label>
            <input id="stock" className="form-control" value={stock} onChange={e => setStock(e.target.value)} />
          </div>
          <button className="btn btn-primary" onClick={save}>Save</button>
        </div>
      </div>
    </>
  );
}

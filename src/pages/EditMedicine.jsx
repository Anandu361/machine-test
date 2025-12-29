import { useParams, useNavigate } from "react-router-dom";
import { useMedicine } from "../context/MedicineContext";
import { useState } from "react";

export default function EditMedicine() {
  const { id } = useParams();
  const { medicines, updateMedicine } = useMedicine();
  const med = medicines.find(m => m.id === Number(id));
  const [stock, setStock] = useState(med.stock);
  const navigate = useNavigate();

  const save = () => {
    updateMedicine({ ...med, stock });
    navigate("/medicines");
  };

  return (
    <>
      <h2>Edit {med.name}</h2>
      <input value={stock} onChange={e => setStock(e.target.value)} />
      <button onClick={save}>Save</button>
    </>
  );
}

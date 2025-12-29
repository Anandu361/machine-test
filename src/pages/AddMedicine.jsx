import { useState } from "react";
import { useMedicine } from "../context/MedicineContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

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
      alert(e.message);
    }
  };

  return (
    <>
      <h2>Add Medicine</h2>
      <input placeholder="Name" onChange={e => setName(e.target.value)} />
      <input placeholder="Stock" onChange={e => setStock(e.target.value)} />
      <button onClick={handleAdd}>Add</button>
    </>
  );
}

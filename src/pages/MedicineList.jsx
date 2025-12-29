import { useMedicine } from "../context/MedicineContext";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function MedicineList() {
  const { medicines, deleteMedicine } = useMedicine();
  const { user } = useAuth();
  const [search, setSearch] = useState("");

  const filtered = medicines.filter(
    m => m.userId === user.id && m.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <h2>My Medicines</h2>
      <input placeholder="Search" onChange={e => setSearch(e.target.value)} />
      {filtered.map(m => (
        <div key={m.id}>
          {m.name} | Stock: {m.stock} | {m.createdAt}
          <Link to={`/edit/${m.id}`}>Edit</Link>
          <button onClick={() => deleteMedicine(m.id)}>Delete</button>
        </div>
      ))}
    </>
  );
}

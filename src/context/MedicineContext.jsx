import { createContext, useContext, useState } from "react";
import { useAuth } from "./AuthContext";

const MedicineContext = createContext();
const MAX = 5;

export const MedicineProvider = ({ children }) => {
  const { user } = useAuth();
  const [medicines, setMedicines] = useState(
    JSON.parse(localStorage.getItem("medicines")) || []
  );

  const save = (data) => {
    setMedicines(data);
    localStorage.setItem("medicines", JSON.stringify(data));
  };

  const addMedicine = (medicine) => {
    const userMeds = medicines.filter(m => m.userId === user.id);
    if (userMeds.length >= MAX) {
      throw new Error("Maximum 5 medicines allowed");
    }
    save([...medicines, medicine]);
  };

  const deleteMedicine = (id) => {
    save(medicines.filter(m => m.id !== id));
  };

  const updateMedicine = (updated) => {
    save(medicines.map(m => m.id === updated.id ? updated : m));
  };

  return (
    <MedicineContext.Provider value={{ medicines, addMedicine, deleteMedicine, updateMedicine }}>
      {children}
    </MedicineContext.Provider>
  );
};

export const useMedicine = () => useContext(MedicineContext);

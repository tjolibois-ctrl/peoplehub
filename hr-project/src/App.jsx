import { useState } from "react";
import EmployeeCard from "./components/EmployeeCard";
import EmployeeCard from "./components/EmployeeCard.css";


function App() {
  const [employees, setEmployees] = useState([
    {
      name: "Jolibois Towensia",
      position: "Développeur",
      department: "IT",
      active: true
    },
    {
      name: "Marie Pierre",
      position: "RH",
      department: "Ressources Humaines",
      active: false
    }
  ]);

  const addEmployee = (employee) => {
    setEmployees([...employees, employee]);
  };

  return (
    <div>
      <h1>Gestion des employés</h1>

      <EmployeeForm addEmployee={addEmployee} />

      <EmployeeList employees={employees} />
    </div>
  );
}

export default App;
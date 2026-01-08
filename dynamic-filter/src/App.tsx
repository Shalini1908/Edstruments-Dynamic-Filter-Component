import { useState } from "react";
import { employees } from "./data/employees";
import { applyFilters } from "./filtering/applyFilters";
import { FilterPanel } from "./components/filters/FilterPanel";
import { EmployeeTable } from "./components/table/EmployeeTable";
import type { FilterRule } from "./types/filter";
import "./App.css";

function App() {
  const [filteredData, setFilteredData] = useState(employees);

  const handleFiltersChange = (filters: FilterRule[]) => {
    const result = applyFilters(employees, filters);
    setFilteredData(result);
  };

  return (
    <div className="app-container">
      <h1>Dynamic Employee Filter</h1>
      <FilterPanel onFiltersChange={handleFiltersChange} />
      <EmployeeTable data={filteredData} />
    </div>
  );
}

export default App;

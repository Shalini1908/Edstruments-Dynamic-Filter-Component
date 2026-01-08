import React, { useState } from "react";
import { FilterRow } from "./FilterRow";
import type { FilterRule } from "../../types/filter";

interface Props {
  onFiltersChange: (filters: FilterRule[]) => void;
}

export const FilterPanel: React.FC<Props> = ({ onFiltersChange }) => {
  const [filters, setFilters] = useState<FilterRule[]>([]);

  const addFilter = () => {
    const newFilter: FilterRule = {
      id: crypto.randomUUID(),
      field: "",
      type: "text",
      operator: "equals",
      value: "",
    };

    const updated = [...filters, newFilter];
    setFilters(updated);
    onFiltersChange(updated);
  };

  const updateFilter = (updatedFilter: FilterRule) => {
    const updated = filters.map((f) =>
      f.id === updatedFilter.id ? updatedFilter : f
    );
    setFilters(updated);
    onFiltersChange(updated);
  };

  const removeFilter = (id: string) => {
    const updated = filters.filter((f) => f.id !== id);
    setFilters(updated);
    onFiltersChange(updated);
  };

  return (
    <div className="filter-panel">
      {filters.map((f) => (
        <FilterRow
          key={f.id}
          filter={f}
          onChange={updateFilter}
          onRemove={() => removeFilter(f.id)}
        />
      ))}
      <button onClick={addFilter}>Add Filter</button>
    </div>
  );
};

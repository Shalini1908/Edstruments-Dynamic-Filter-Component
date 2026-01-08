import React from "react";
import type { FilterRule, Operator } from "../../types/filter";
import { FIELD_CONFIGS } from "../../config/fields";

interface Props {
  filter: FilterRule;
  onChange: (filter: FilterRule) => void;
  onRemove: () => void;
}

export const FilterRow: React.FC<Props> = ({
  filter,
  onChange,
  onRemove,
}) => {
  const fieldConfig = FIELD_CONFIGS.find(f => f.key === filter.field);

  const handleFieldChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const key = e.target.value;
    const config = FIELD_CONFIGS.find(f => f.key === key);
    if (!config) return;

    onChange({
      ...filter,
      field: key,
      type: config.type,
      operator: config.operators[0],
      value: "",
    });
  };

  const handleOperatorChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange({
      ...filter,
      operator: e.target.value as Operator,
      value: "",
    });
  };

  const handleValueChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    onChange({ ...filter, value: e.target.value });
  };

  const handleBooleanChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange({
      ...filter,
      value: e.target.value === "true",
    });
  };

  return (
    <div className="filter-row">
      {/* FIELD */}
      <select value={filter.field} onChange={handleFieldChange}>
        <option value="">Select field</option>
        {FIELD_CONFIGS.map(f => (
          <option key={f.key} value={f.key}>
            {f.label}
          </option>
        ))}
      </select>

      {/* OPERATOR */}
      <select value={filter.operator} onChange={handleOperatorChange}>
        {fieldConfig?.operators.map(op => (
          <option key={op} value={op}>
            {op}
          </option>
        ))}
      </select>

      {/* VALUE */}
      {filter.type === "boolean" ? (
        <select
          value={String(filter.value)}
          onChange={handleBooleanChange}
        >
          <option value="">Select</option>
          <option value="true">True</option>
          <option value="false">False</option>
        </select>
      ) : filter.type === "single-select" ||
        filter.type === "multi-select" ? (
        <select value={filter.value} onChange={handleValueChange}>
          <option value="">Select value</option>
          {fieldConfig?.options?.map(opt => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={
            filter.type === "number"
              ? "number"
              : filter.type === "date"
              ? "date"
              : "text"
          }
          value={filter.value}
          onChange={handleValueChange}
        />
      )}

      <button onClick={onRemove}>Remove</button>
    </div>
  );
};

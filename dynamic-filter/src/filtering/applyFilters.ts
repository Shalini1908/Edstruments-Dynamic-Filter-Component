import type { Employee } from "../types/employee";
import type { FilterRule } from "../types/filter";


function getValue(obj: any, path: string) {
  return path.split(".").reduce((acc, key) => acc?.[key], obj);
}

export function applyFilters(
  data: Employee[],
  filters: FilterRule[]
): Employee[] {
  if (!filters.length) return data;

  return data.filter((item) =>
    filters.every((filter) => {
      if (!filter.field || filter.value === "" || filter.value === null) {
        return true;
      }

      const fieldValue = getValue(item, filter.field);
      const filterValue = filter.value;

      if (fieldValue === undefined) return true;

      switch (filter.operator) {
        case "equals":
          return fieldValue === filterValue;

        case "contains":
          return String(fieldValue)
            .toLowerCase()
            .includes(String(filterValue).toLowerCase());

        case "gt":
          return Number(fieldValue) > Number(filterValue);

        case "gte":
          return Number(fieldValue) >= Number(filterValue);

        case "lt":
          return Number(fieldValue) < Number(filterValue);

        case "lte":
          return Number(fieldValue) <= Number(filterValue);

        case "before":
          return (
            new Date(String(fieldValue)) <
            new Date(String(filterValue))
          );

        case "after":
          return (
            new Date(String(fieldValue)) >
            new Date(String(filterValue))
          );

        case "in":
          return Array.isArray(fieldValue)
            ? fieldValue.includes(filterValue)
            : false;

        case "notIn":
          return Array.isArray(fieldValue)
            ? !fieldValue.includes(filterValue)
            : fieldValue !== filterValue;

        default:
          return true;
      }
    })
  );
}

import type { FieldType, Operator } from "../types/filter";

export interface FieldConfig {
  key: string;
  label: string;
  type: FieldType;
  operators: Operator[];
  options?: string[];
}

export const FIELD_CONFIGS: FieldConfig[] = [
  {
    key: "name",
    label: "Name",
    type: "text",
    operators: ["equals", "contains"],
  },
  {
    key: "email",
    label: "Email",
    type: "text",
    operators: ["equals", "contains"],
  },
  {
  key: "age",
  label: "Age",
  type: "number",
  operators: ["equals", "gt", "gte", "lt", "lte"],
},

  {
    key: "department",
    label: "Department",
    type: "single-select",
    operators: ["equals", "notIn"],
    options: ["Engineering", "HR", "Sales", "Marketing"],
  },
  {
    key: "salary",
    label: "Salary",
    type: "number",
    operators: ["equals", "gt", "gte", "lt", "lte"],
  },
  {
    key: "joiningDate",
    label: "Joining Date",
    type: "date",
    operators: ["before", "after"],
  },
  {
    key: "skills",
    label: "Skills",
    type: "multi-select",
    operators: ["in", "notIn"],
    options: ["React", "TypeScript", "Node.js", "GraphQL"],
  },
  {
    key: "isActive",
    label: "Active",
    type: "boolean",
    operators: ["equals"],
  },
  {
    key: "address.city",
    label: "City",
    type: "text",
    operators: ["equals", "contains"],
  },
];

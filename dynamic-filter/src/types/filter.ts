export type Operator =
  | "equals"
  | "contains"
  | "gt"
  | "gte"
  | "lt"
  | "lte"
  | "before"
  | "after"
  | "in"
  | "notIn";

export type FieldType =
  | "text"
  | "number"
  | "date"
  | "boolean"
  | "single-select"
  | "multi-select";

export interface FilterRule {
  id: string;
  field: string;
  type: FieldType;
  operator: Operator;
  value: any;
}

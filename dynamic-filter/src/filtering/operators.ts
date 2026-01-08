export const OPERATORS_BY_TYPE = {
  text: ["equals", "contains"],
  number: ["equals", "gt", "gte", "lt", "lte"],
  date: ["before", "after"],
  boolean: ["equals"],
  "single-select": ["equals", "notIn"],
  "multi-select": ["in", "notIn"],
} as const;

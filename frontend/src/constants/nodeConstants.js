// Input types for input node
export const INPUT_TYPES = [
  { value: "Text", label: "Text" },
  { value: "File", label: "File" },
];

// Output types for output node
export const OUTPUT_TYPES = [
  { value: "Text", label: "Text" },
  { value: "File", label: "Image" },
];

// Node types that are sinks (no source handle) — excluded from the {{ }} dropdown
export const OUTPUT_ONLY_TYPES = ["customOutput"];

// Sort orders for sort node
export const SORT_ORDERS = [
  { value: "asc", label: "Ascending" },
  { value: "desc", label: "Descending" },
];

// HTTP methods for request node
export const HTTP_METHODS = ["GET", "POST", "PUT", "DELETE"];

// Variable types for code node
export const VARIABLE_TYPES = ["int", "double", "char", "string", "bool"];

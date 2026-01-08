import type { Employee } from "../types/employee";

const names = [
  "Sunita Sharma",
  "Geeta Verma",
  "Rahul Mehta",
  "Amit Singh",
  "Neha Gupta",
  "Rohit Kumar",
  "Priya Patel",
  "Ankit Jain",
  "Pooja Malhotra",
  "Vikas Aggarwal",
];

const departments = ["Engineering", "HR", "Sales", "Marketing"];
const cities = ["Delhi", "Mumbai", "Bengaluru", "Pune", "Hyderabad"];
const skillsPool = ["React", "TypeScript", "Node.js", "GraphQL", "SQL"];

export const employees: Employee[] = Array.from({ length: 50 }, (_, i) => {
  const id = i + 1;
  const name = names[i % names.length];

  const email = name
    .toLowerCase()
    .replace(/\s+/g, ".") + "@company.com";

  return {
    id,
    name,
    email,
    age: 22 + (id % 30),
    department: departments[id % departments.length],
    salary: 40000 + id * 1500,
    skills: [
      skillsPool[id % skillsPool.length],
      skillsPool[(id + 2) % skillsPool.length],
    ],
    isActive: id % 2 === 0,
    joiningDate: `202${id % 4}-0${(id % 9) + 1}-15`,

    projects: id % 6,
    lastReview: `2024-0${(id % 9) + 1}-10`,
    performanceRating: Number((3 + (id % 3) + Math.random()).toFixed(1)),

    address: {
      city: cities[id % cities.length],
      state: "India",
      country: "India",
    },
  };
});

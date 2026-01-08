import React from "react";
import type { Employee } from "../../types/employee";

interface Props {
  data: Employee[];
}

export const EmployeeTable: React.FC<Props> = ({ data }) => {
  if (!data.length) return <p>No data</p>;

  return (
    <table border={1} cellPadding={8} style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Age</th>
          <th>Department</th>
          <th>Salary</th>
          <th>Skills</th>
          <th>Active</th>
          <th>Joining Date</th>
          <th>City</th>
        </tr>
      </thead>
      <tbody>
        {data.map(emp => (
          <tr key={emp.id}>
            <td>{emp.name}</td>
            <td>{emp.email}</td>
            <td>{emp.age}</td>
            <td>{emp.department}</td>
            <td>{emp.salary}</td>
            <td>{emp.skills.join(", ")}</td>
            <td>{emp.isActive ? "Yes" : "No"}</td>
            <td>{emp.joiningDate}</td>
            <td>{emp.address.city}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

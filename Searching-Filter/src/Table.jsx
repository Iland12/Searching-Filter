import React from "react";

const Table = ({ data }) => {
  return (
    <table id="table">
      <tbody>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Gender</th>
        </tr>
        {data.map((items) => (
          <tr key="id">
            <td>{items.name}</td>
            <td>{items.email}</td>
            <td>{items.gender}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Table;

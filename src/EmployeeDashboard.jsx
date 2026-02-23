import React, { useState } from "react";
import axios from "axios";
import EmpNav from "./EmpNav";

export default function EmployeeDashboard() {

  const [searchby, setsearchby] = useState("");
  const [keyword, setkeyword] = useState("");
  const [searchresult, setsearchresult] = useState([]);

  const serachemployee = () => {
    let url = "";

    if (searchby === "firstname") {
  url = `http://localhost:8080/employee/firstname/${keyword}`;
} 
else if (searchby === "lastname") {
  url = `http://localhost:8080/employee/lastname/${keyword}`;
} 
else if (searchby === "designation") {
  url = `http://localhost:8080/employee/designation/${keyword}`;
} 
else if (searchby === "department") {
  url = `http://localhost:8080/employee/department/${keyword}`;
}

    axios.get(url)
      .then((response) => {
        if (response.data.length === 0) {
          alert(`No matching record found for ${searchby}`);
          setsearchresult([]);
        } else {
          setsearchresult(response.data);
        }
      })
      .catch(() => {
        alert("Error in search");
      });
  };

  return (
    <>
    
    <div className="container mt-4">
       

      {/* Search Controls */}
      <div className="d-flex gap-3 align-items-center mb-4">
        <span>Search by:</span>

        <select
          className="form-select w-auto"
          onChange={(e) => setsearchby(e.target.value)}
        >
          <option value="">Select</option>
          <option value="firstname">First Name</option>
          <option value="lastname">Last Name</option>
          <option value="designation">Designation</option>
          <option value="department">Department</option>
        </select>

        {searchby && (
          <div className="d-flex gap-2">
            <input
              type="text"
              className="form-control"
              placeholder={`Enter ${searchby}`}
              onChange={(e) => setkeyword(e.target.value)}
            />
            <button className="btn btn-warning" onClick={serachemployee}>
              Search
            </button>
          </div>
        )}
      </div>

      {/* Card Results */}
      <div className="row">
        {searchresult.map((emp) => (
          <div className="col-md-4 mb-4" key={emp.empid}>
            <div className="card shadow-sm h-100">

              <div className="card-body">
                <h5 className="card-title">
                  {emp.firstname} {emp.lastname}
                </h5>

                <p className="card-text">
                  <strong>ID:</strong> {emp.empid} <br/>
                  <strong>Designation:</strong> {emp.designation} <br/>
                  <strong>Department:</strong> {emp.department}
                </p>
              
              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
    </>
  );
}

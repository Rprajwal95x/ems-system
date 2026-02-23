import React, { useState, useEffect } from "react";
import axios from "axios";


function ViewEmployee() {

  const [searchby, setsearchby] = useState("");
  const [keyword, setkeyword] = useState("");
  const [searchresult, setsearchresult] = useState([]);

  const [employees, setEmployees] = useState([]);
  const [reload, setReload] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [selectedEmpId, setSelectedEmpId] = useState(null);

  // Personal States
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [gender, setGender] = useState("");
  const [email, setEmail] = useState("");
  const [dob, setDob] = useState("");
  const [contactNo, setContactNo] = useState("");
  const [adharNo, setAdharNo] = useState("");
  const [panNo, setPanNo] = useState("");
  const [address, setAddress] = useState("");
  const [profile, setProfile] = useState("");

  // Professional States
  const [exp, setExp] = useState("");
  const [salary, setSalary] = useState("");
  const [joiningDate, setJoiningDate] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");
  const [reportingManager, setReportingManager] = useState("");
  const [status, setStatus] = useState("");
  const [workLocation, setWorkLocation] = useState("");

  // Image Preview
  const handleprofile = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => setProfile(reader.result);
    reader.readAsDataURL(file);
  };

  // Fetch Employees
  useEffect(() => {
    axios.get("http://localhost:8080/employee/all")
      .then((res) => setEmployees(res.data))
      .catch((err) => console.error(err));
  }, [reload]);

  // Delete Employee (FIXED)
  const handleDelete = (empid) => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    axios.delete(`http://localhost:8080/employee/delete/${empid}`)
      .then((res) => {
        alert(res.data);
        setReload(!reload);
      })
      .catch(() => alert("Delete Failed"));
  };

  // Open Update Modal
  const readyToUpdate = (emp) => {
    setSelectedEmpId(emp.empid);

    setFirstName(emp.firstname || "");
    setMiddleName(emp.middlename || "");
    setLastName(emp.lastname || "");
    setGender(emp.gender || "");
    setEmail(emp.emial || "");
    setDob(emp.dob || "");
    setContactNo(emp.contactno || "");
    setAdharNo(emp.adharno || "");
    setPanNo(emp.panno || "");
    setAddress(emp.address || "");
    setProfile(emp.profile || "");

    setExp(emp.exp || "");
    setSalary(emp.salary || "");
    setJoiningDate(emp.joiningdate || "");
    setDepartment(emp.department || "");
    setDesignation(emp.designation || "");
    setReportingManager(emp.reportingmanager || "");
    setStatus(emp.stutus || "");
    setWorkLocation(emp.worklocation || "");

    setShowForm(true);
  };

  // Update Employee
  const updateEmployee = (e) => {
    e.preventDefault();

    const employee = {
      firstname: firstName,
      middlename: middleName,
      lastname: lastName,
      gender: gender,
      emial: email,
      dob: dob,
      contactno: contactNo,
      adharno: adharNo,
      panno: panNo,
      address: address,
      profile: profile,
      exp: exp,
      salary: salary,
      joiningdate: joiningDate,
      department: department,
      designation: designation,
      reportingmanager: reportingManager,
      stutus: status,
      worklocation: workLocation
    };

    axios.put(`http://localhost:8080/employee/update/${selectedEmpId}`, employee)
      .then((res) => {
        alert(res.data);
        setShowForm(false);
        setReload(!reload);
      })
      .catch(() => alert("Update Failed"));
  };

  // SEARCH EMPLOYEE (FIXED)
  const serachemployee = () => {
    if (!searchby || !keyword) {
      alert("Select search field and enter keyword");
      return;
    }

    let url = "";

    if (searchby === "firstname") {
      url = `http://localhost:8080/employee/firstname/${encodeURIComponent(keyword)}`;
    } 
    else if (searchby === "lastname") {
      url = `http://localhost:8080/employee/lastname/${encodeURIComponent(keyword)}`;
    } 
    else if (searchby === "designation") {
      url = `http://localhost:8080/employee/designation/${encodeURIComponent(keyword)}`;
    } 
    else if (searchby === "department") {
      url = `http://localhost:8080/employee/department/${encodeURIComponent(keyword)}`;
    }

    axios.get(url)
      .then((response) => {
        setsearchresult(response.data);
      })
      .catch(() => alert("Search API error"));
  };

  return (
    <>
      

      <div className="container mt-4 ">

        {/* SEARCH BAR */}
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
              <button
                className="btn btn-secondary"
                onClick={() => setsearchresult([])}
              >
                Reset
              </button>
            </div>
          )}
        </div>

        <h3 className="text-center mb-4">Employee List</h3>

        <div className="row">
          {(searchresult.length > 0 ? searchresult : employees).map((emp) => (
            <div className="col-md-4 mb-4" key={emp.empid}>
              <div className="card shadow h-100 bg-success bg-dark">
                <div className="card-body text-center text-white">

                  <img
                    src={emp.profile || "https://via.placeholder.com/80"}
                    alt="profile"
                    className="rounded-circle mb-3"
                    height="80"
                    width="80"
                  />

                  <h5>{emp.firstname} {emp.lastname}</h5>
                  <p><strong>Email:</strong> {emp.emial}</p>
                  <p><strong>Department:</strong> {emp.department}</p>
                  <p><strong>Designation:</strong> {emp.designation}</p>

                  <div className="d-flex justify-content-between">
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(emp.empid)}
                    >
                      Delete
                    </button>

                    <button
                      className="btn btn-warning btn-sm"
                      onClick={() => readyToUpdate(emp)}
                    >
                      Update
                    </button>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>

        {/* UPDATE MODAL */}
        {showForm && (
          <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
            <div className="modal-dialog modal-lg">
              <div className="modal-content">

                <div className="modal-header">
                  <h5 className="modal-title">Update Employee</h5>
                  <button
                    className="btn-close"
                    onClick={() => setShowForm(false)}
                  ></button>
                </div>

                <div className="modal-body">
                  <form onSubmit={updateEmployee}>

                    <input className="form-control mb-2" placeholder="First Name" value={firstName} onChange={(e)=>setFirstName(e.target.value)} />
                    <input className="form-control mb-2" placeholder="Middle Name" value={middleName} onChange={(e)=>setMiddleName(e.target.value)} />
                    <input className="form-control mb-2" placeholder="Last Name" value={lastName} onChange={(e)=>setLastName(e.target.value)} />
                    <input className="form-control mb-2" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
                    <input type="date" className="form-control mb-2" value={dob} onChange={(e)=>setDob(e.target.value)} />
                    <input className="form-control mb-2" placeholder="Contact No" value={contactNo} onChange={(e)=>setContactNo(e.target.value)} />
                    <input className="form-control mb-2" placeholder="Aadhar No" value={adharNo} onChange={(e)=>setAdharNo(e.target.value)} />
                    <input className="form-control mb-2" placeholder="PAN No" value={panNo} onChange={(e)=>setPanNo(e.target.value)} />
                    <textarea className="form-control mb-2" placeholder="Address" value={address} onChange={(e)=>setAddress(e.target.value)} />
                    <input className="form-control mb-2" placeholder="Experience" value={exp} onChange={(e)=>setExp(e.target.value)} />
                    <input className="form-control mb-2" placeholder="Salary" value={salary} onChange={(e)=>setSalary(e.target.value)} />
                    <input type="date" className="form-control mb-2" value={joiningDate} onChange={(e)=>setJoiningDate(e.target.value)} />
                    <input className="form-control mb-2" placeholder="Department" value={department} onChange={(e)=>setDepartment(e.target.value)} />
                    <input className="form-control mb-2" placeholder="Designation" value={designation} onChange={(e)=>setDesignation(e.target.value)} />
                    <input className="form-control mb-2" placeholder="Reporting Manager" value={reportingManager} onChange={(e)=>setReportingManager(e.target.value)} />
                    <input className="form-control mb-2" placeholder="Status" value={status} onChange={(e)=>setStatus(e.target.value)} />
                    <input className="form-control mb-2" placeholder="Work Location" value={workLocation} onChange={(e)=>setWorkLocation(e.target.value)} />

                    <input type="file" className="form-control mb-2" onChange={handleprofile} />
                    {profile && <img src={profile} height="120" alt="preview" />}

                    <button className="btn btn-primary w-100 mt-3">Update Employee</button>

                  </form>
                </div>

              </div>
            </div>
          </div>
        )}

      </div>
    </>
  );
}

export default ViewEmployee;

import React, { useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

function AddEmployee() {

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
  const [exp, setExp] = useState("");
  const [salary, setSalary] = useState("");
  const [joiningDate, setJoiningDate] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");
  const [reportingManager, setReportingManager] = useState("");
  const [status, setStatus] = useState("");
  const [workLocation, setWorkLocation] = useState("");

  const [err, setErrors] = useState({});

  // profile preview
  const handleprofile = (e) => {
    const file = e.target.files[0];
    if (file) setProfile(URL.createObjectURL(file));
  };

  // ================= VALIDATION =================
  const validate = () => {
    let e = {};
    const today = new Date().toISOString().split("T")[0];

    // Name
    if (!firstName || firstName.trim().length < 3)
      e.firstName = "First name minimum 3 letters";

    if (!lastName || lastName.trim().length < 2)
      e.lastName = "Last name required";

    // Gender
    if (!gender) e.gender = "Select gender";

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) e.email = "Email required";
    else if (!emailRegex.test(email)) e.email = "Invalid email";

    // DOB
    if (!dob) e.dob = "DOB required";
    else if (dob > today) e.dob = "Future DOB not allowed";

    // Mobile
    if (!contactNo) e.contactNo = "Mobile required";
    else if (!/^[6-9]\d{9}$/.test(contactNo))
      e.contactNo = "Invalid mobile";

    // Aadhaar
    if (!adharNo) e.adharNo = "Aadhaar required";
    else if (!/^\d{12}$/.test(adharNo))
      e.adharNo = "Aadhaar must be 12 digits";

    // PAN
    if (!panNo) e.panNo = "PAN required";
    else if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(panNo))
      e.panNo = "Invalid PAN";

    // Address
    if (!address) e.address = "Address required";

    // Experience
    if (!exp) e.exp = "Experience required";
    else if (exp < 0) e.exp = "Invalid experience";

    // Salary
    if (!salary) e.salary = "Salary required";
    else if (salary <= 0) e.salary = "Invalid salary";

    // Joining
    if (!joiningDate) e.joiningDate = "Joining date required";
    else if (dob && joiningDate <= dob)
      e.joiningDate = "Joining must be after DOB";

    // Dept
    if (!department) e.department = "Department required";

    // Designation
    if (!designation) e.designation = "Designation required";

    // Manager
    if (!reportingManager) e.reportingManager = "Manager required";

    // Status
    if (!status) e.status = "Select status";

    // Location
    if (!workLocation) e.workLocation = "Location required";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // ================= SUBMIT =================
  const addemp = (event) => {
    event.preventDefault();
    if (!validate()) return;

    const employee = {
      firstname: firstName,
      middlename: middleName,
      lastname: lastName,
      gender,
      email,
      dob,
      contactno: contactNo,
      adharno: adharNo,
      panno: panNo,
      address,
      profile,
      exp,
      salary,
      joiningdate: joiningDate,
      department,
      designation,
      reportingmanager: reportingManager,
      status,
      worklocation: workLocation
    };

    axios.post("http://localhost:8080/employee/add", employee)
      .then(res => alert(res.data))
      .catch(() => alert("Error saving employee"));
  };

  // ================= UI =================
  return (
    <>
   

      <div className="container mt-4">
        <div className="card shadow">
          <div className="card-body">
            <h4 className="text-center mb-4">Add Employee</h4>

            <form onSubmit={addemp} noValidate>

              <h5>Personal Details</h5>

              <div className="row">
                <div className="col-md-4 mb-3">
                  <label>First Name</label>
                  <input className="form-control"
                    value={firstName}
                    onChange={e => setFirstName(e.target.value)} />
                  <small className="text-danger">{err.firstName}</small>
                </div>

                <div className="col-md-4 mb-3">
                  <label>Middle Name</label>
                  <input className="form-control"
                    value={middleName}
                    onChange={e => setMiddleName(e.target.value)} />
                </div>

                <div className="col-md-4 mb-3">
                  <label>Last Name</label>
                  <input className="form-control"
                    value={lastName}
                    onChange={e => setLastName(e.target.value)} />
                  <small className="text-danger">{err.lastName}</small>
                </div>
              </div>

              <div className="row">
                <div className="col-md-4 mb-3">
                  <label>Gender</label>
                  <select className="form-control"
                    value={gender}
                    onChange={e => setGender(e.target.value)}>
                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                  <small className="text-danger">{err.gender}</small>
                </div>

                <div className="col-md-4 mb-3">
                  <label>Email</label>
                  <input className="form-control"
                    value={email}
                    onChange={e => setEmail(e.target.value)} />
                  <small className="text-danger">{err.email}</small>
                </div>

                <div className="col-md-4 mb-3">
                  <label>DOB</label>
                  <input type="date" className="form-control"
                    value={dob}
                    onChange={e => setDob(e.target.value)} />
                  <small className="text-danger">{err.dob}</small>
                </div>
              </div>

              <div className="row">
                <div className="col-md-4 mb-3">
                  <label>Mobile</label>
                  <input className="form-control"
                    value={contactNo}
                    onChange={e => setContactNo(e.target.value)} />
                  <small className="text-danger">{err.contactNo}</small>
                </div>

                <div className="col-md-4 mb-3">
                  <label>Aadhaar</label>
                  <input className="form-control"
                    value={adharNo}
                    onChange={e => setAdharNo(e.target.value)} />
                  <small className="text-danger">{err.adharNo}</small>
                </div>

                <div className="col-md-4 mb-3">
                  <label>PAN</label>
                  <input className="form-control"
                    value={panNo}
                    onChange={e => setPanNo(e.target.value.toUpperCase())} />
                  <small className="text-danger">{err.panNo}</small>
                </div>
              </div>

              <div className="mb-3">
                <label>Address</label>
                <textarea className="form-control"
                  value={address}
                  onChange={e => setAddress(e.target.value)} />
                <small className="text-danger">{err.address}</small>
              </div>

              <h5>Professional Details</h5>

              <div className="row">
                <div className="col-md-4 mb-3">
                  <label>Experience</label>
                  <input type="number" className="form-control"
                    value={exp}
                    onChange={e => setExp(e.target.value)} />
                  <small className="text-danger">{err.exp}</small>
                </div>

                <div className="col-md-4 mb-3">
                  <label>Salary</label>
                  <input type="number" className="form-control"
                    value={salary}
                    onChange={e => setSalary(e.target.value)} />
                  <small className="text-danger">{err.salary}</small>
                </div>

                <div className="col-md-4 mb-3">
                  <label>Joining Date</label>
                  <input type="date" className="form-control"
                    value={joiningDate}
                    onChange={e => setJoiningDate(e.target.value)} />
                  <small className="text-danger">{err.joiningDate}</small>
                </div>
              </div>

              <div className="row">
                <div className="col-md-4 mb-3">
                  <label>Department</label>
                  <input className="form-control"
                    value={department}
                    onChange={e => setDepartment(e.target.value)} />
                  <small className="text-danger">{err.department}</small>
                </div>

                <div className="col-md-4 mb-3">
                  <label>Designation</label>
                  <input className="form-control"
                    value={designation}
                    onChange={e => setDesignation(e.target.value)} />
                  <small className="text-danger">{err.designation}</small>
                </div>

                <div className="col-md-4 mb-3">
                  <label>Manager</label>
                  <input className="form-control"
                    value={reportingManager}
                    onChange={e => setReportingManager(e.target.value)} />
                  <small className="text-danger">{err.reportingManager}</small>
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label>Status</label>
                  <select className="form-control"
                    value={status}
                    onChange={e => setStatus(e.target.value)}>
                    <option value="">Select</option>
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                  <small className="text-danger">{err.status}</small>
                </div>

                <div className="col-md-6 mb-3">
                  <label>Work Location</label>
                  <input className="form-control"
                    value={workLocation}
                    onChange={e => setWorkLocation(e.target.value)} />
                  <small className="text-danger">{err.workLocation}</small>
                </div>
              </div>

              <div className="mb-3">
                <label>Profile Photo</label>
                <input type="file" className="form-control"
                  accept="image/*"
                  onChange={handleprofile} />
                {profile && (
                  <img src={profile} alt="preview"
                    style={{ height: 120, marginTop: 10 }} />
                )}
              </div>

              <div className="text-center">
                <button className="btn btn-primary px-4">
                  Save Employee
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default AddEmployee;

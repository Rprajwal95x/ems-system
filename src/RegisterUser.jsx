import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function RegisterUser() {
  const navigate = useNavigate();
  const [isregistered, setIsregister] = useState(false);

  const [user, setUser] = useState({
    firstname: "",
    lastname: "",
    email: "",
    gender: "",
    contactno: "",
    username: "",
    password: "",
    confirmpassword: "",
    empid: "",
    role: ""
  });

  const [errors, setErrors] = useState({});

  // ================= INPUT =================
  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const selectRole = (role) => {
    setUser({ ...user, role });
  };

  // ================= REGISTER VALIDATION =================
  const validateRegister = () => {
    let err = {};

    if (!user.firstname.trim()) err.firstname = "First name required";
    if (!user.lastname.trim()) err.lastname = "Last name required";

    if (!user.email) err.email = "Email required";
    else if (!/\S+@\S+\.\S+/.test(user.email))
      err.email = "Invalid email";

    if (!user.gender) err.gender = "Gender required";

    if (!user.contactno) err.contactno = "Contact required";
    else if (!/^\d{10}$/.test(user.contactno))
      err.contactno = "Must be 10 digits";

    if (!user.empid) err.empid = "EmpID required";
    if (!user.username) err.username = "Username required";
    if (!user.password) err.password = "Password required";

    if (!user.confirmpassword)
      err.confirmpassword = "Confirm password required";
    else if (user.password !== user.confirmpassword)
      err.confirmpassword = "Passwords do not match";

    if (!user.role) err.role = "Select role";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  // ================= LOGIN VALIDATION =================
  const validateLogin = () => {
    let err = {};
    if (!user.username) err.username = "Username required";
    if (!user.password) err.password = "Password required";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  // ================= REGISTER =================
  const register = () => {
    if (!validateRegister()) return;

    axios
      .get(`http://localhost:8080/employee/getbyid?empid=${user.empid}`)
      .then((res) => {
        if (!res.data) {
          setErrors((prev) => ({
            ...prev,
            empid: "Employee ID not found in Employee table"
          }));
          return;
        }

        axios
          .post("http://localhost:8080/register", user)
          .then((response) => {
            alert(response.data);
            setIsregister(true);
            setErrors({});
          })
          .catch(() => alert("Registration failed"));
      })
      .catch(() => alert("Error verifying Employee ID"));
  };

  // ================= LOGIN =================
  const doLogin = () => {
    if (!validateLogin()) return;

    axios
      .post("http://localhost:8080/login", {
        username: user.username,
        password: user.password
      })
      .then((res) => {
        const loggedUser = res.data;

        alert("Login Success");

        localStorage.setItem("userinfo", JSON.stringify(loggedUser));
        window.dispatchEvent(new Event("userChanged"));

        if (loggedUser?.role?.toUpperCase() === "ADMIN") {
          navigate("/admindashboard");
        } else if (loggedUser?.role?.toUpperCase() === "EMPLOYEE") {
          navigate("/employee-dashboard");
        } else {
          navigate("/home");
        }
      })
      .catch(() => alert("Invalid credentials"));
  };

  return (
    <div className="container mt-5">

      {/* Toggle Buttons */}
      <div className="text-center mb-4">
        <button
          className={`btn me-2 ${
            !isregistered ? "btn-primary" : "btn-outline-primary"
          }`}
          onClick={() => setIsregister(false)}
        >
          Register
        </button>

        <button
          className={`btn ${
            isregistered ? "btn-success" : "btn-outline-success"
          }`}
          onClick={() => setIsregister(true)}
        >
          Login
        </button>
      </div>

      {/* ================= REGISTER ================= */}
      {!isregistered ? (
        <div className="mx-auto" style={{ maxWidth: "500px" }}>
          <h3 className="text-center mb-3">Create Account</h3>

          {[
            { name: "firstname", placeholder: "First Name" },
            { name: "lastname", placeholder: "Last Name" },
            { name: "email", placeholder: "Email" },
            { name: "contactno", placeholder: "Contact No" },
            { name: "empid", placeholder: "Employee ID" },
            { name: "username", placeholder: "Username" }
          ].map((field) => (
            <div className="mb-2" key={field.name}>
              <input
                name={field.name}
                placeholder={field.placeholder}
                onChange={handleChange}
                className={`form-control ${
                  errors[field.name] ? "is-invalid" : ""
                }`}
              />
              <div className="invalid-feedback">
                {errors[field.name]}
              </div>
            </div>
          ))}

          <div className="mb-2">
            <select
              name="gender"
              onChange={handleChange}
              className={`form-control ${
                errors.gender ? "is-invalid" : ""
              }`}
            >
              <option value="">Select Gender</option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
            </select>
            <div className="invalid-feedback">{errors.gender}</div>
          </div>

          <div className="mb-2">
            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              className={`form-control ${
                errors.password ? "is-invalid" : ""
              }`}
            />
            <div className="invalid-feedback">{errors.password}</div>
          </div>

          <div className="mb-2">
            <input
              type="password"
              
              name="confirmpassword"
              placeholder="Confirm Password"
              onChange={handleChange}
              className={`form-control ${
                errors.confirmpassword ? "is-invalid" : ""
              }`}
            />
            <div className="invalid-feedback">
              {errors.confirmpassword}
            </div>
          </div>

          <div className="mb-2 text-center">
            <button
              type="button"
              className={`btn me-2 ${
                user.role === "ADMIN"
                  ? "btn-success"
                  : "btn-outline-success"
              }`}
              onClick={() => selectRole("ADMIN")}
            >
              Admin
            </button>

            <button
              type="button"
              className={`btn ${
                user.role === "EMPLOYEE"
                  ? "btn-primary"
                  : "btn-outline-primary"
              }`}
              onClick={() => selectRole("EMPLOYEE")}
            >
              Employee
            </button>

            {errors.role && (
              <div className="text-danger mt-1">
                {errors.role}
              </div>
            )}
          </div>

          <button
            className="btn btn-dark w-100 mt-2"
            onClick={register}
          >
            Register
          </button>
        </div>
      ) : (
        /* ================= LOGIN ================= */
        <div className="mx-auto" style={{ maxWidth: "400px" }}>
          <h3 className="text-center mb-3">Login</h3>

          <div className="mb-2">
            <input
              name="username"
              placeholder="Username"
              onChange={handleChange}
              className={`form-control ${
                errors.username ? "is-invalid" : ""
              }`}
            />
            <div className="invalid-feedback">
              {errors.username}
            </div>
          </div>

          <div className="mb-2">
            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              className={`form-control ${
                errors.password ? "is-invalid" : ""
              }`}
            />
            <div className="invalid-feedback">
              {errors.password}
            </div>
          </div>

          <button
            className="btn btn-dark w-100 mt-2"
            onClick={doLogin}
          >
            Login
          </button>
        </div>
      )}
    </div>
  );
}

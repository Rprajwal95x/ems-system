import axios from "axios";
import React, { useEffect, useState } from "react";

export default function UpdateLeavestusts() {
  const [leave, setLeave] = useState([]);
  const [reload, setReload] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:8080/leave/all")
      .then((res) => {
        setLeave(res.data);
      })
      .catch(() => {
        alert("error loading data");
      });
  }, [reload]);

  const update = (leaveid, status) => {
    axios
      .put(`http://localhost:8080/leave/status/${leaveid}/${status}`)
      .then((res) => {
        alert(res.data);
        setReload(!reload);
      })
      .catch(() => {
        alert("update failed");
      });
  };

  return (
    
    <div className="container mt-4 ">
      <div className="card shadow bg-dark">
        <div className="card-header bg-primary text-white text-center">
          <h4>Update Leave Status</h4>
        </div>

        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-bordered table-striped table-hover text-center align-middle">
              <thead className="table-dark">
                <tr>
                  <th>Leaveid</th>
                  <th>Firstname</th>
                  <th>Lastname</th>
                  <th>Empid</th>
                  <th>FromDate</th>
                  <th>Todate</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {leave.map((l) => (
                  <tr key={l.leaveid}>
                    <td>{l.leaveid}</td>
                    <td>{l.firstname}</td>
                    <td>{l.lastname}</td>
                    <td>{l.employee?.empid}</td>
                    <td>{l.fromdate}</td>
                    <td>{l.todate}</td>
                    <td>{l.reason}</td>
                    <td>
                      <span
                        className={`badge ${
                          l.status === "APPROVED"
                            ? "bg-success"
                            : l.status === "REJECTED"
                            ? "bg-danger"
                            : "bg-warning text-dark"
                        }`}
                      >
                        {l.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-success btn-sm me-2 rounded-pill"
                        onClick={() => update(l.leaveid, "APPROVED")}
                      >
                        Approve
                      </button>

                      <button
                        className="btn btn-danger btn-sm rounded-pill"
                        onClick={() => update(l.leaveid, "REJECTED")}
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

import axios from "axios";
import React, { useEffect, useState } from "react";

export default function ViewLeaveStatus() {

  const [leaves, setLeaves] = useState([]);
  const [empid, setEmpid] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [selectedLeave, setSelectedLeave] = useState(null);

  const [fromdate, setFromdate] = useState("");
  const [todate, setTodate] = useState("");
  const [reason, setReason] = useState("");

  // ✅ load empid from login
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("userinfo"));
    if (user) {
      setEmpid(user.empid);
      fetchLeaves(user.empid);   // ✅ pass id
    }
  }, []);

  // ✅ fetch leaves by empid
  const fetchLeaves = (empid) => {
    axios
      .get(`http://localhost:8080/leave/employee/${empid}`)
      .then((res) => setLeaves(res.data)
    )
      .catch(() => alert("Failed to load leaves"));
  };

  // ✅ cancel leave
  const cancelLeave = (leaveid) => {
    if (window.confirm("Cancel this leave?")) {
      axios
        .delete(`http://localhost:8080/leave/cancel/${leaveid}`)
        .then(() => {
          alert("Leave cancelled");
          
          fetchLeaves(empid);   // ✅ use state id
        })
        .catch(() => alert("Cancel failed"));
    }
  };

  // ✅ open modal
  const openModal = (leave) => {
    setSelectedLeave(leave);
    setFromdate(leave.fromdate);
    setTodate(leave.todate);
    setReason(leave.reason);
    setShowModal(true);
  };

  // ✅ update leave
  const updateLeave = () => {
    axios
      .put(`http://localhost:8080/leave/update/${selectedLeave.leaveid}`, {
        fromdate,
        todate,
        reason,
      })
      .then(() => {
        alert("Leave updated");
        setShowModal(false);
        fetchLeaves(empid);   // ✅ refresh
      })
      .catch(() => alert("Update failed"));
  };

  return (
    <div className="container mt-4">
      <h3 className="text-primary mb-3">My Leave Status</h3>

      <table className="table table-bordered shadow">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>From</th>
            <th>To</th>
            <th>Reason</th>
            <th>Empid</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {leaves.map((l) => (
            <tr key={l.leaveid}>
              <td>{l.leaveid}</td>
              <td>{l.fromdate}</td>
              <td>{l.todate}</td>
              <td>{l.reason}</td>
              <td>{l.employee?.empid}</td>
              <td>{l.status}</td>

              <td>
                <button
  className="btn btn-danger btn-sm me-2"
  onClick={() => {
    console.log("Cancel clicked", l.leaveid);
    cancelLeave(l.leaveid);
  }}
>
  Cancel
</button>

               <button
  className="btn btn-warning btn-sm"
  onClick={() => {
    console.log("Update clicked", l);
    openModal(l);
  }}
>
  Update
</button>

              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ✅ Modal */}
      {showModal && (
        <div className="modal d-block" style={{ background: "#00000088" }}>
          <div className="modal-dialog">
            <div className="modal-content p-3">

              <h4 className="text-primary">Update Leave</h4>

              <label>From Date</label>
              <input
                type="date"
                className="form-control mb-2"
                value={fromdate}
                onChange={(e) => setFromdate(e.target.value)}
              />

              <label>To Date</label>
              <input
                type="date"
                className="form-control mb-2"
                value={todate}
                onChange={(e) => setTodate(e.target.value)}
              />

              <label>Reason</label>
              <textarea
                className="form-control mb-3"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />

              <button
                className="btn btn-success me-2"
                onClick={updateLeave}
              >
                Save
              </button>

              <button
                className="btn btn-secondary"
                onClick={() => setShowModal(false)}
              >
                Close
              </button>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}

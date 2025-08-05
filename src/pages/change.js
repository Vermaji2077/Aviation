import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

function ChangePassword() {
  const [currentpass, setCurrentpass] = useState('');
  const [newpass, setNewpass] = useState('');

  const handleChangePassword = () => {
    const localData = localStorage.getItem("mydata");

    if (!localData) {
      Swal.fire("Error", "User not logged in.", "error");
      return;
    }

    let user;
    try {
      user = JSON.parse(localData);
    } catch (err) {
      console.error("Invalid localStorage data:", err);
      Swal.fire("Error", "Corrupted user data. Please log in again.", "error");
      return;
    }

    const uid = user.Id;

    if (!uid) {
      Swal.fire("Error", "User ID missing.", "error");
      return;
    }

    if (!currentpass || !newpass) {
      Swal.fire("Warning", "Please fill in both password fields.", "warning");
      return;
    }

    axios.post("http://localhost:6557/api/changepw", {
      uid: uid,
      currentpass: currentpass,
      newpass: newpass
    })
    .then((res) => {
      if (res.data.success) {
        Swal.fire("Success", res.data.msg, "success").then(() => {
          window.location.reload();
        });
      } else {
        Swal.fire("Warning", res.data.msg, "warning");
      }
    })
    .catch((err) => {
      console.error("❌ Server error:", err);
      Swal.fire("Error", "Something went wrong. Try again later.", "error");
    });
  };

  return (
    <section className="bg-light min-vh-100 py-5 mt-5 pt-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow p-4 bg-white">
              <h2 className="text-center text-primary mb-4">Change Password</h2>
              <form>
                <div className="mb-3">
                  <label className="form-label">Current Password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter current password"
                    value={currentpass}
                    onChange={(e) => setCurrentpass(e.target.value)}
                  />
                </div>
                <div className="mb-4">
                  <label className="form-label">New Password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter new password"
                    value={newpass}
                    onChange={(e) => setNewpass(e.target.value)}
                  />
                </div>
                <div className="d-grid">
                  <button type="button" className="btn btn-primary" onClick={handleChangePassword}>
                    Change Password
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ChangePassword;

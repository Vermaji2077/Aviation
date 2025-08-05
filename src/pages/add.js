import React, { useState } from "react";
import swal from "sweetalert2";
import Axios from 'axios';

function Add_dest() {
  const [filename, setFilename] = useState("");

  const postdata = (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const city = document.getElementById("city").value;
    const price = document.getElementById("price").value;
    const desc = document.getElementById("desc").value;

    const formData = new FormData();
    formData.append("npimg", filename);
    formData.append("name", name);
    formData.append("city", city);
    formData.append("price", price);
    formData.append("desc", desc);

    Axios.post('http://localhost:6557/api/add', formData, {
      headers: { "Content-Type": "multipart/form-data" }
    })
    .then((response) => {
      if (response.data.msg) {
        swal.fire("Success", response.data.msg, "success");
      } else {
        swal.fire("Added", "Service added successfully", "success");
      }
    })
    .catch((error) => {
      swal.fire("Error", error.response?.data?.msg || "Something went wrong", "error");
    });
  };

  return (
    <section className="bg-light min-vh-100 py-5 mt-5 pt-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow p-4 bg-white">
              <h2 className="text-center text-primary mb-4">Add Service</h2>
              <form className="signin-form">
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Service Name*</label>
                  <input type="text" id="name" placeholder="Enter Service name" className="form-control" />
                </div>
                <div className="mb-3">
                  <label htmlFor="city" className="form-label">City*</label>
                  <input type="text" id="city" placeholder="Enter city" className="form-control" />
                </div>
                <div className="mb-3">
                  <label htmlFor="price" className="form-label">Price*</label>
                  <input type="number" id="price" placeholder="Enter price" className="form-control" />
                </div>
                <div className="mb-3">
                  <label htmlFor="desc" className="form-label">Description*</label>
                  <input type="text" id="desc" placeholder="Enter description" className="form-control" />
                </div>
                <div className="mb-4">
                  <label className="form-label">Upload Image</label>
                  <input type="file" className="form-control" onChange={(e) => setFilename(e.target.files[0])} />
                </div>
                <div className="d-grid">
                  <button className="btn btn-primary" onClick={postdata}>Submit</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Add_dest;
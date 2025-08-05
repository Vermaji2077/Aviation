import React from 'react';
import Axios from 'axios';
import Swal from 'sweetalert2';
function Login() {
  function postdata() {
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    Axios.post('http://localhost:6557/api/verify', {
  email: email,
  password: password
}).then((response) => {
  if (response.data.message) {
    Swal.fire({
      title: 'Oops...',
      text: response.data.message,
      icon: 'warning',
      confirmButtonText: 'OK',
    }).then(() => {
      window.location = "/login";
    });
  } else {
    let obj = {
      Id: response.data[0].Id,
      sname: response.data[0].name,
      email: email
    };
    localStorage.setItem('mydata', JSON.stringify(obj));
    Swal.fire({
      title: 'Success!',
      text: `Welcome ${response.data[0].name}`,
      icon: 'success',
      confirmButtonText: 'Continue',
    }).then(() => {
      localStorage.setItem("useremail", email);
      window.location = "/";
    });
  }
}).catch((error) => {
  Swal.fire({
    title: 'Login Failed',
    text: 'Server error or invalid credentials',
    icon: 'error',
    confirmButtonText: 'Try Again',
  });
});
  }
  return (
    <section className="bg-light min-vh-100 py-5 mt-5 pt-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow p-4 bg-white">
              <h2 className="text-center text-primary mb-4">Login</h2>
              <form>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    className="form-control"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="password" className="form-label">Password</label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    placeholder="Enter your password"
                    className="form-control"
                    required
                  />
                </div>

                <div className="d-grid">
                  <button type="button" className="btn btn-primary" onClick={postdata}>
                    Login
                  </button>
                </div>

                <div className="mb-4 text-end">
                  <a href="/forgot" className="text-primary text-decoration-none">
                    Forgot Password?
                  </a>
                </div>

                <div className="text-center mt-4">
                  <a
                    href="/register"
                    className="bg-white border text-dark p-2 rounded text-decoration-none d-inline-block"
                  >
                    Don't have an account? Click here to register
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Login;

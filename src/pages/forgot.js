import React from 'react';
import Axios from 'axios';
import Swal from 'sweetalert2';

function Forgot() {
  const handleResetPassword = () => {
    const email = document.getElementById("email").value;

    if (!email) {
      Swal.fire({
        icon: 'warning',
        title: 'Email Required',
        text: 'Please enter your registered email address.',
      });
      return;
    }

    Axios.post('http://localhost:6557/api/forgotpass', { email })
      .then((response) => {
        if (response.data.success) {
          Swal.fire({
            icon: 'success',
            title: 'Email Sent',
            text: response.data.message,
          });
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Not Registered',
            text: 'This email is not registered.',
          });
        }
      })
      .catch((error) => {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Something went wrong. Please try again later.',
        });
      });
  };

  return (
    <section className="bg-light min-vh-100 py-5 mt-5 pt-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow p-4 bg-white">
              <h2 className="text-center text-primary mb-4">Forgot Password</h2>
              <form>
                <div className="mb-4">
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

                <div className="d-grid">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleResetPassword}
                  >
                    Reset Password
                  </button>
                </div>

                <div className="text-center mt-4">
                  <a
                    href="/login"
                    className="bg-white border text-dark p-2 rounded text-decoration-none d-inline-block"
                  >
                    Remember your password? Back to login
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

export default Forgot;

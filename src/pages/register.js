import React from "react";
import Axios from "axios";
import Swal from "sweetalert2";
import { useForm } from "react-hook-form";

function Register() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm();

  const password = watch("password");

  const onSubmit = (data) => {
    const { name, email, mob, password } = data;

    Axios.post("http://localhost:6557/api/insert", {
      name,
      email,
      mobile: mob,
      password,
    })
      .then(() => {
        Swal.fire("User Registered!", "", "success").then(() => {
          window.location = "/login";
        });
      })
      .catch((error) => {
        const msg = error.response?.data?.error || "Something went wrong!";
        Swal.fire("Error", msg, "error").then(() => {
          if (msg.includes("already")) reset();
        });
      });
  };

  return (
    <section className="bg-light min-vh-100 py-5 mt-5 pt-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow p-4 bg-white">
              <h2 className="text-center text-primary mb-4">Register</h2>

              {/* Form Starts */}
              <form>
                {/* Name */}
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Your Name*</label>
                  <input
                    type="text"
                    id="name"
                    className="form-control"
                    placeholder="Enter your name"
                    {...register("name", {
                      required: "Name is required",
                      pattern: {
                        value: /^[A-Za-z ]+$/,
                        message: "Only letters and spaces allowed",
                      },
                    })}
                  />
                  {errors.name && <p className="text-danger small">{errors.name.message}</p>}
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email*</label>
                  <input
                    type="email"
                    id="email"
                    className="form-control"
                    placeholder="Enter your email"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                        message: "Enter a valid email",
                      },
                    })}
                  />
                  {errors.email && <p className="text-danger small">{errors.email.message}</p>}
                </div>

                {/* Mobile */}
                <div className="mb-3">
                  <label htmlFor="mob" className="form-label">Mobile*</label>
                  <input
                    type="tel"
                    id="mob"
                    className="form-control"
                    placeholder="Enter your mobile number"
                    {...register("mob", {
                      required: "Mobile number is required",
                      pattern: {
                        value: /^[6-9]\d{9}$/,
                        message: "Enter valid 10-digit number starting with 6-9",
                      },
                    })}
                  />
                  {errors.mob && <p className="text-danger small">{errors.mob.message}</p>}
                </div>

                {/* Password */}
                <div className="mb-3">
                  <label htmlFor="password" className="form-label">Password*</label>
                  <input
                    type="password"
                    id="password"
                    className="form-control"
                    placeholder="Enter password"
                    {...register("password", {
                      required: "Password is required",
                      pattern: {
                        value: /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/,
                        message: "8-16 chars with upper, lower, digit & special char",
                      },
                    })}
                  />
                  {errors.password && <p className="text-danger small">{errors.password.message}</p>}
                </div>

                {/* Confirm Password */}
                <div className="mb-4">
                  <label htmlFor="cpassword" className="form-label">Confirm Password*</label>
                  <input
                    type="password"
                    id="cpassword"
                    className="form-control"
                    placeholder="Confirm your password"
                    {...register("cpassword", {
                      required: "Please confirm your password",
                      validate: (value) =>
                        value === password || "Passwords do not match",
                    })}
                  />
                  {errors.cpassword && <p className="text-danger small">{errors.cpassword.message}</p>}
                </div>
              </form>
              <div className="d-grid">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleSubmit(onSubmit)}
                >
                  Register
                </button>
              </div>
              <div className="text-center mt-4">
                <a
                  href="/login"
                  className="bg-white border text-dark p-2 rounded text-decoration-none d-inline-block"
                >
                  Already have an account? Click here to login
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Register;

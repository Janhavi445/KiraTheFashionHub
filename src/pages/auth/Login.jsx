import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

   
    if (email.trim() !== '' && password.trim() !== '') {
      alert('Login Successful!');
      navigate('/myaccount');
    } else {
      alert('Please enter email and password');
    }
  };

  return (
    <>
      <section className="vh-100">
        <div className="container-fluid h-custom">
          <div className="row d-flex justify-content-center align-items-center h-100 gap-3">

            {/* Left Image */}
            <div className="col-md-6 col-lg-6 col-xl-5 py-7">
              <img
                src="https://template.canva.com/EAEwRSVxKu8/2/0/1600w--MimhRgEqQ0.jpg"
                className="img-fluid"
                alt="Fashion Login"
              />
            </div>

            {/* Login Form */}
            <div
              className="col-md-8 col-lg-6 col-xl-4 offset-xl-1 p-4"
              style={{ backgroundColor: "bisque", borderRadius: "20px" }}
            >
              <form onSubmit={handleLogin}>

                <h1 className="mb-4 fw-bold text-center">Login Page</h1>

                {/* Email */}
                <div className="form-outline mb-4">
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                {/* Password */}
                <div className="form-outline mb-3">
                  <input
                    type="password"
                    className="form-control form-control-lg"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                {/* Remember + Forgot */}
                <div className="d-flex justify-content-between mb-4">
                  <div className="form-check">
                    <input className="form-check-input" type="checkbox" />
                    <label className="form-check-label ms-2">
                      Remember me
                    </label>
                  </div>
                  <a href="#!" className="text-muted">Forgot password?</a>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="btn btn-primary btn-lg w-100"
                  style={{ borderRadius: "30px" }}
                >
                  Login
                </button>

                <p className="text-center mt-3">
                  Don’t have an account?{" "}
                  <a href="#!" className="link-primary fw-bold">Register</a>
                </p>

              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Login;

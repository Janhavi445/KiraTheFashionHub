import React from "react";

function Signup() {
  return (
    <section
      className="vh-100 bg-image"
      style={{
        backgroundImage:
          "url('https://media.istockphoto.com/id/1181346407/photo/successful-tailor-shop.jpg?s=612x612&w=0&k=20&c=RB-iyxa4JWf2lPZU2CsSgpmDAM3w75wcB5QV0kLrjNo=')",
      }}
    >
      <div className="mask d-flex align-items-center h-100 gradient-custom-3 ">
        <div className="container h-100">
          <div className="row d-flex justify-content-center align-items-center h-100">
            <div className="col-12 col-md-9 col-lg-7 col-xl-6">
              <div className="card" style={{ borderRadius: "15px" }}>
                <div className="card-body p-5">
                  <h2 className="text-uppercase text-center mb-5">
                    Create an account
                  </h2>

                  <form>
                    <div className="form-outline mb-4">
                      <input type="text" className="form-control form-control-lg" />
                      <label className="form-label">Your Name</label>
                    </div>

                    <div className="form-outline mb-4">
                      <input type="email" className="form-control form-control-lg" />
                      <label className="form-label">Your Email</label>
                    </div>

                    <div className="form-outline mb-4">
                      <input type="password" className="form-control form-control-lg" />
                      <label className="form-label">Password</label>
                    </div>

                    <div className="form-outline mb-4">
                      <input type="password" className="form-control form-control-lg" />
                      <label className="form-label">Repeat your password</label>
                    </div>

                    <div className="form-check d-flex justify-content-center mb-4">
                      <input className="form-check-input me-2" type="checkbox" />
                      <label className="form-check-label">
                        I agree all statements in{" "}
                        <a href="#!" className="text-body">
                          <u>Terms of service</u>
                        </a>
                      </label>
                    </div>

                    <div className="d-flex justify-content-center ">
                      <button className="btn btn-success btn-lg">
                        Register
                      </button>
                    </div>

                    <p className="text-center text-muted mt-4">
                      Already have an account?{" "}
                      <a href="#!" className="fw-bold text-body">
                        <u>Login here</u>
                        
                      </a>
                    </p>
                  </form>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Signup;

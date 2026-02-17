import React from "react";

function Myaccount() {
  return (
    <div className="container-fluid py-4 bg-light min-vh-100">
      <div className="row g-4">

        {/* Sidebar */}
        <div className="col-lg-3 col-md-4">
          <div className="card shadow-sm border-0 rounded-4">
            <div className="card-body text-center">
              <img
                src="https://via.placeholder.com/90"
                className="rounded-circle mb-2"
                alt="user"
              />
              <h6 className="mb-0">Janhavi Patil</h6>
              <small className="text-muted">janhavi@gmail.com</small>
            </div>

            <ul className="list-group list-group-flush">
              <li className="list-group-item active">
                <i className="bi bi-person me-2"></i> My Profile
              </li>
              <li className="list-group-item">
                <i className="bi bi-bag me-2"></i> My Orders
              </li>
              <li className="list-group-item">
                <i className="bi bi-geo-alt me-2"></i> Addresses
              </li>
              <li className="list-group-item">
                <i className="bi bi-heart me-2"></i> Wishlist
              </li>
              <li className="list-group-item text-danger">
                <i className="bi bi-box-arrow-right me-2"></i> Logout
              </li>
            </ul>
          </div>
        </div>

        {/* Main Content */}
        <div className="col-lg-9 col-md-8">
          <div className="card shadow-sm border-0 rounded-4">
            <div className="card-header bg-white border-0">
              <h5 className="mb-0">Account Details</h5>
            </div>

            <div className="card-body">
              <div className="row g-4">

                <div className="col-md-6">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value="Janhavi Patil"
                    readOnly
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value="janhavi@gmail.com"
                    readOnly
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Mobile</label>
                  <input
                    type="text"
                    className="form-control"
                    value="+91 98765 43210"
                    readOnly
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Gender</label>
                  <input
                    type="text"
                    className="form-control"
                    value="Female"
                    readOnly
                  />
                </div>
              </div>

              <div className="mt-4 d-flex gap-2">
                <button className="btn btn-primary">
                  Edit Profile
                </button>
                <button className="btn btn-outline-secondary">
                  Change Password
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Myaccount;

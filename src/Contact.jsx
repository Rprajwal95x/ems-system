import React from "react";


export default function Contact() {
  return (
    <div className="contact-page">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="card shadow border-0 contact-card">
              <div className="card-body p-5">

                <h2 className="text-center contact-title mb-4">
                  Contact Us
                </h2>

                <div className="row">

                  {/* Info */}
                  <div className="col-md-5 mb-4 contact-info">
                    <h5 className="contact-heading mb-3">
                      Company Information
                    </h5>

                    <p><strong>Employee Management System</strong></p>
                    <p>📍 Pune, Maharashtra, India</p>
                    <p>📧 support@emsystem.com</p>
                    <p>📞 +91 9021749224</p>

                    <p className="mt-3 text-muted">
                      For any queries regarding employee management,
                      leave approvals, or system support, please contact us.
                    </p>
                  </div>

                  {/* Form */}
                  <div className="col-md-7 contact-form">
                    <h5 className="contact-heading mb-3">
                      Send Message
                    </h5>

                    <form>
                      <div className="mb-3">
                        <label className="form-label">Full Name</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter your name"
                        />
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input
                          type="email"
                          className="form-control"
                          placeholder="Enter your email"
                        />
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Subject</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter subject"
                        />
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Message</label>
                        <textarea
                          className="form-control"
                          rows="4"
                          placeholder="Write your message"
                        ></textarea>
                      </div>

                      <button className="btn contact-btn w-100">
                        Send Message
                      </button>
                    </form>
                  </div>

                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

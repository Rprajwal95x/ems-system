import React from "react";


export default function About() {
  return (
    <div className="about-page">
      <div className="card shadow-lg border-0 about-animate about-card-dark">
        <div className="card-body p-5">

          <h2 className="text-center about-title mb-3">
            Employee Management System
          </h2>

          <p className="text-center about-text mb-4">
            A modern web-based solution designed to streamline employee records,
            leave management, and administrative workflows. This system enhances
            organizational efficiency by providing a centralized platform for
            managing workforce data and leave approvals.
          </p>

          <hr />

          <h4 className="about-section-title mt-4">About Company</h4>
          <p className="about-text">
            Our organization is committed to delivering innovative digital
            solutions that improve business productivity and operational
            efficiency. We specialize in developing scalable web applications
            that simplify workforce management, automate administrative
            processes, and enhance employee engagement.
          </p>

          <p className="about-text">
            With a focus on reliability, usability, and modern technology, we
            help organizations transition from manual processes to intelligent
            digital systems.
          </p>

          <hr />

          <h4 className="about-section-title mt-4 mb-3">
            Technologies Used
          </h4>

          <div className="row text-center">
            <div className="col-md-3 mb-3">
              <div className="p-3 rounded tech-box-dark">
                <h6 className="fw-bold text-info">Frontend</h6>
                <p className="mb-0">React JS</p>
                <small>Bootstrap UI</small>
              </div>
            </div>

            <div className="col-md-3 mb-3">
              <div className="p-3 rounded tech-box-dark">
                <h6 className="fw-bold text-success">Backend</h6>
                <p className="mb-0">Spring Boot</p>
                <small>Java REST API</small>
              </div>
            </div>

            <div className="col-md-3 mb-3">
              <div className="p-3 rounded tech-box-dark">
                <h6 className="fw-bold text-warning">Database</h6>
                <p className="mb-0">MySQL</p>
                <small>Relational DB</small>
              </div>
            </div>

            <div className="col-md-3 mb-3">
              <div className="p-3 rounded tech-box-dark">
                <h6 className="fw-bold text-primary">Architecture</h6>
                <p className="mb-0">RESTful</p>
                <small>Client–Server</small>
              </div>
            </div>
          </div>

          <hr />

          <p className="text-center about-footer mt-4 mb-0">
            © 2026 Employee Management System • Designed for efficient workforce management
          </p>
        </div>
      </div>
    </div>
  );
}

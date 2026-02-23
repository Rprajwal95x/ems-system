import React from 'react';




export default function Home() {
  

  return (
    <>
      {/* Show navbar for all pages if not logged in */}
      

      <div
        style={{
          background: "linear-gradient(to right, #141e30, #243b55)",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 0"
        }}
      >
        <div
          id="carouselExampleControls"
          className="carousel slide shadow-lg"
          data-bs-ride="carousel"
          style={{
            width: "70%",
            maxWidth: "900px",
            borderRadius: "15px",
            overflow: "hidden"
          }}
        >
          <div className="carousel-inner">

            <div className="carousel-item active">
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
                className="d-block w-100"
                alt="Beach"
                style={{ height: "450px", objectFit: "cover" }}
              />
            </div>

            <div className="carousel-item">
              <img
                src="https://images.unsplash.com/photo-1491553895911-0055eca6402d"
                className="d-block w-100"
                alt="Mountain"
                style={{ height: "450px", objectFit: "cover" }}
              />
            </div>

            <div className="carousel-item">
              <img
                src="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
                className="d-block w-100"
                alt="Travel"
                style={{ height: "450px", objectFit: "cover" }}
              />
            </div>

          </div>

          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleControls"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon"></span>
          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleControls"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon"></span>
          </button>

        </div>
      </div>
    </>
  );
}

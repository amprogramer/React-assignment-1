import React, { useState, useEffect } from "react";
import "./Portfolio.css";

import img1 from "../../assets/imgs/poert1.png";
import img2 from "../../assets/imgs/port2.png";
import img3 from "../../assets/imgs/port3.png";

export default function Portfolio() {
  const [previewImage, setPreviewImage] = useState(null);

  const images = [img1, img2, img3, img1, img2, img3];

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setPreviewImage(null);
    }
    if (previewImage) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [previewImage]);

  return (
    <section id="portfolio" className="min-vh-100">
      <div className="container">
          <div className="title mt-4">
            <h1 className="text-center display-6 fw-bold t-color">
              PORTFOLIO COMPONENT
            </h1>
            <div className="star-container mt-3 mb-3 d-flex justify-content-center align-items-center">
              <div id="line" />
              <i className="fa-solid fa-star t-color" />
              <div id="line" />
            </div>
          </div>
        <div className="row py-5 g-4">
          {images.map((img, i) => (
            <div className="col-md-4" key={i}>
              <div
                className="card"
                onClick={() => setPreviewImage(img)}
              >
                <img src={img} className="img-fluid" />

                <div className="overlay d-flex justify-content-center align-items-center">
                  <i className="fa-solid fa-plus text-white fs-2" aria-hidden="true" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {previewImage && (
        <div
          className="preview-img position-fixed top-0 start-0 w-100 vh-100 d-flex justify-content-center align-items-center"
          onClick={() => setPreviewImage(null)}
        >
          <div className="preview-content position-relative" onClick={(e) => e.stopPropagation()}>
            <button className="btn-close btn-close-white preview-close" aria-label="Close" onClick={() => setPreviewImage(null)} />
            <img src={previewImage} className="preview-image" alt="preview" />
          </div>
        </div>
      )}
    </section>
  );
}

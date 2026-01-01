import React from "react";
import "./Contact.css";

export default function Contact() {
  return (
    <div>
      <section id="contact" className="min-vh-100 d-flex justify-content-center align-items-center">
        <div className="container">
          <div className="title">
            <h1 className="text-center display-6 fw-bold t-color">
              CONTACT SECTION
            </h1>
            <div className="star-container mt-3 mb-3 d-flex justify-content-center align-items-center">
              <div id="line" />
              <i className="fa-solid fa-star t-color" />
              <div id="line" />
            </div>
          </div>
          <div className="w-50 mx-auto">
            <div className="input-container">
              <input id="uName" type="text" className="form-control mt-5 mb-5 border-0 border-bottom" placeholder="userName" />
            </div>
            <div className="input-container">
              <input id="uAge" type="number" className="form-control mb-5 border-0 border-bottom" placeholder="userAge" />
            </div>
            <div className="input-container">
              <input id="uEmail" type="email" className="form-control mb-5 border-0 border-bottom" placeholder="userEmail" />
            </div>
            <div className="input-container">
              <input id="uPass" type="password" className="form-control mb-4 border-0 border-bottom" placeholder="userPassword" />
            </div>
            <button className="btn btn-success px-5">Send Message</button>
          </div>
        </div>
      </section>
    </div>
  );

}

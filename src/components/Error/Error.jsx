import React from "react";
import errorImg from "../../assets/imgs/Oops.svg";

export default function Error() {
  return (
    <section className="min-vh-100 d-flex justify-content-center align-items-center">
      <div className="text-center">
        <img src={errorImg} alt="error 404" className="w-50 mt-4" />
      </div>
    </section>
  );
}

import React from "react";

function Pricing() {
  return (
    <div className="container mb-5 ">
      <div className="row md-5 ms-4">
        <div className="col-5 ps-5 ms-5 ">
          <h2 className="pricing-text fs-3 mb-4">Unbeatable pricing</h2>
          <p className="pricing-subtext  ">
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <a href="" className="pricing-link ">
            See pricing <i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>
        <div className="col    ">
          <div class=" row mt-5 pricing-right">
            <div class=" col-4 d-flex align-items-center price-item">
              <img className="" src="media\pricing0.svg" width="120" alt="Free account opening" />
              <p className="" style={{fontSize:"11px"}}>Free account opening</p>
            </div>
            <div class="col-4 d-flex align-items-center price-item">
              <img
                src="media\pricing0.svg"  width="120"
                alt="Free equity delivery and direct mutual funds"
              />
              <p className=""style={{fontSize:"11px"}}>Free equity delivery and direct mutual funds</p>
            </div>
            <div class="col-4 d-flex align-items-center price-item">
              <img src="media\other-trades.svg" width="120" alt="Intraday and F&O" />
              <p style={{fontSize:"11px"}}>Intraday and F&amp;O</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;

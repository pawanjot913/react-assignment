import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row text-center mb-5 pb-5 mt-5 pt-5">
        <h3 className="fs-3">Charges</h3>
        <p className="fs-5">List of all charges and taxes</p>
      </div>
      <div class=" row text-center pricing-hero mt-5 pt-5 pricing-right">
        <div class=" col-4  price-item">
          <img
            className=""
            src="media\pricing0.svg"
            alt="Free account opening"
          />
          <h4>Free equity delivery</h4>
          <p className="">
            All equity delivery investments (NSE, BSE), are absolutely free — ₹
            0 brokerage.
          </p>
        </div>

        <div class="col-4  price-item">
          <img src="media\other-trades.svg" alt="Intraday and F&O" />
          <h4>Intraday and F&O trades</h4>
          <p >
            Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades. Flat
            ₹20 on all option trades.
          </p>
        </div>
        <div class="col-4  price-item">
          <img
            src="media\pricing0.svg"
            alt="Free equity delivery and direct mutual funds"
          />
          <h4>Free direct MF</h4>
          <p className="" >
            All direct mutual fund investments are absolutely free — ₹ 0
            commissions & DP charges.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;

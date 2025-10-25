import React from "react";

function Education() {
  return (
    <div className="container mt-5 pb-5"> 
      <div className="row  mt-5">
        <div className="col ps-5 ">
          <img
            src="media\index-education.svg"
            alt="Awards Image"
            className="awards-image "
          />
        </div>
        <div className="col mt-5 pd-5">
          <h4>Free and open market education</h4>
          <p className="mt-4">
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <a href="" className="pricing-link ">
            Varsity <i class="fa-solid fa-arrow-right"></i>
          </a>

          <div className="mt-5">
            <p>
              TradingQ&A, the most active trading and investment community in
              India for all your market related queries.
            </p>
            <a href="" className="pricing-link ">
              TradingQ&A <i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Education;

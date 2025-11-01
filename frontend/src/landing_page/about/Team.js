import React from "react";

function Team() {
  return (
    <div className="container mt-5 pb-5">
      <div className="row  text-center mt-5">
        <h4>People</h4>
      </div>
      <div className="row   mt-5">
        <div className="col-1 "></div>
        <div className="col-4 text-center ms-5 ps-5 ">
          <img
            src="media\nithinKamath.jpg" style={{borderRadius:"100%",width:"70%"}}
            alt="Awards Image"
            className="awards-image "
            />
            <h5 className="mt-4">Nithin Kamath</h5>
            <p>Founder, CEO</p>
        </div>
        <div  style={{lineHeight:"2rem"}} className="col-5  fs-6 text-left pd-5">
          <p className="mt-4">
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>

          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen.</p>
          <p>
           Connect on Homepage / TradingQnA / Twitter
          </p>
        </div>
         {/* <div className="col-1 "></div> */}
      </div>
    </div>
  );
}

export default Team;

import React from "react";

function Universe() {
    const newLocal = "auto";
  return (
    <div className="text-center mt-5 pt-5 ">
      <h4>The Zerodha Universe</h4>
      <p className="mt-4">
        Extend your trading and investment experience even further with our partner platforms
      </p>
      <div className="row">
        <div className="col">
            <img  style={{width:"150px", height:"auto"}} src="media\zerodhaFundhouse.png" />
        </div>
        <div className="col">
             <img style={{width:"150px", height:"auto"}} src="media\sensibullLogo.svg" />
        </div>
        <div className="col">
             <img style={{width:"150px", height:"auto"}} src="media\tijori.svg" />
        </div>
      </div>
      <div className="row">        <div className="col">
             <img style={{width:"150px", height:"auto"}} src="media\streakLogo.png" />
        </div>
        <div className="col">
             <img style={{width:"150px", height:"auto"}} src="media\smallcaseLogo.png" />
        </div>
        <div className="col">
             <img style={{width:"150px", height:"auto"}} src="media\dittoLogo.png" />
        </div>
      </div>

      <button
        className="btn btn-primary mt-4 fs-5"
        style={{ width: "15% ", margin: "0 Auto" }}
      >
        Sign up for free
      </button>
    </div>
  );
}

export default Universe;

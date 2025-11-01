import React from "react";

function RightSection({img,topic,paragraph,trydemo}) {
  return (
    <div className="container mt-5 ">
      <div className="row  align-items-center  mt-5">
        <div className="col  mt-5 ms-5 ps-5">
          <h4>{topic}</h4>
          <p className="mt-4">{paragraph}</p>
          <a href={trydemo} className="pricing-link mb-3  ">
            Learn More <i class="fa-solid fa-arrow-right"></i>
          </a>
         
         

         
        </div>
        <div className="col-1 mt-5 "></div>
         <div className="col-7  ">
            <img src={img} alt="Awards Image" className="awards-image  " />
          </div>
      </div>
    </div>
  );
}

export default RightSection;

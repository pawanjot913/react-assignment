import React from 'react';

function LeftSection({img,topic,paragraph,trydemo,learnmore}) {
    return ( 
         <div className="container mt-5 pb-5"> 
      <div className="row container ms-5 mt-5">
        <div className="col-6  ps-5  ">
          <img
          
            src={img}
            alt="Awards Image"
            className="awards-image "
          />
        </div>
        <div className="col-1  "></div>
        <div className="col-4 mt-5 pd-5">
          <h4>{topic}</h4>
          <p className="mt-4 me-5">
            {paragraph}
          </p>
          <a href={trydemo} className="pricing-link mb-3  ">
           Try Demo <i class="fa-solid fa-arrow-right"></i>
          </a>
            <a href={learnmore} className="pricing-link  ms-5 ">
              Learnmore <i class="fa-solid fa-arrow-right"></i>
            </a>
            <div className="">
                <img className="mt-4" src="media/googlePlayBadge.svg"/>
                <img className="ms-3 mt-4" src="media/appstoreBadge.svg"/>
            </div>
         
        </div>
        {/* <div className="col-1 ps-5 "></div> */}
      </div>
    </div>
     );
}

export default LeftSection;
import React from 'react';


function Hero() {
    return ( 
        <div className="Container pd-5">
            <div className='row text-center' >
                
                    <img src="media\homeHero.png" style={{width:"60%",margin:"0 auto"}} alt="Hero Image" className='hero-image mt-5 mb-5'/>
                    <h3 className='hero-text '>Invest in everything</h3>
                    <p className='hero-subtext'>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
                    <button className='btn btn-primary fs-5' style={{width:"15% ", margin:"0 Auto"}}>Sign up for free</button>
                
                
                
            </div>
        </div>
     );
}

export default Hero;
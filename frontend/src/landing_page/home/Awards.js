import React from 'react';


function Awards() {
    return ( 
        <div className="container pd-5 my-5"> 
        <div className='row' >
            <div className='col '>
                <img src="media\largestBroker.svg" alt="Awards Image" className='awards-image '/>
            </div>
            <div className='col mt-5 '>
                <h2 className='awards-text '>Largest broker in india</h2>
                <p className='awards-subtext'> 2+ million Zerodha clients contribute to over 15% of all retail
            order volumes in India daily by trading and investing in:</p>
                <div className='row mt-5'>
                    <div className='col '>
                        <ul className='awards-list'>
                            <li><p>Futures and Options</p></li>
                            <li><p>Commodity derivatives</p></li>
                            <li><p>Currency derivatives</p></li>
                            
                        </ul>
                    </div>
                     <div className='col '>
                        <ul className='awards-list'>
                            <li><p>Stocks & IPOs</p></li>
                            <li><p>Direct mutual funds</p></li>
                            <li><p>Bonds and Govt. Securities</p></li>
                            
                        </ul>

                    </div>
                    <img src="media\pressLogos.png" alt="Awards Badge" style={{width:"90%"}} className='awards-badge mt-4'/>
                </div>
            </div>
                 

        </div>
        </div>


     );
}

export default Awards;
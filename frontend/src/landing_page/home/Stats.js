import React from 'react';


function Stats() {
    return ( 
        <div className="container p-5">
            <div className='row p-5'>
                <div className='col-5 p-5 '>
                    <h3 className='stats-text '>Trust with confidence</h3>
                    <div>
                    <h4 className='stats-subtext mt-5 '>Customer-first always</h4>
                    <p className='text-muted'>That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>
                    </div>
                      <div>
                    <h4 className='stats-subtext mt-5 '>No spam or gimmicks</h4>
                    <p className='text-muted'>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. Our philosophies.</p>
                    </div>
                    <div>
                    <h4 className='stats-subtext mt-5 '>The Zerodha universe</h4>
                    <p className='text-muted'>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
                    </div>
                    <div>
                    <h4 className='stats-subtext mt-5 '>Do better with money</h4>
                    <p className='text-muted'>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>
                    </div>

                </div>
                <div className='col'>
                    <img src="media\ecosystem.png" style={{width:"100%"}} alt="Ecosystem Image" className='stats-image '/>
                    <div className='text-center mt-4'>
                        <a href='' className='mx-5' >Explore our products <i class="fa-solid fa-arrow-right"></i></a>
                        <a href=''>Try Kite demo <i class="fa-solid fa-arrow-right"></i> </a>
                    </div>
                </div>
            
            </div>
        
        
        </div>
     );
}

export default Stats;
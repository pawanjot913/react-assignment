import React from "react";
import Hero from "../products/Hero";
import LeftSection from "../products/LeftSection";
import RightSection from "../products/RightSection";
import Universe from "../products/Universe";

function ProductsPage() {
  return (
    <div>
      <>
        <Hero />
        <LeftSection
          img="media\kite.png"
          topic="Kite"
          paragraph="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
          trydemo="#"
          learnmore="#"
        />
        <RightSection
          img="media\console.png"
          topic="Console"
          paragraph="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
          trydemo="#"
        />
        <LeftSection
          img="media\coin.png"
          topic="Coin"
          paragraph="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
          trydemo="#"
          learnmore="#"
        />
        <RightSection
          img="media\kiteconnect.png"
          topic="Kite Connect API"
          paragraph="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
          trydemo="#"
        />
         <LeftSection
          img="media\varsity.png"
          topic="Varsity mobile"
          paragraph="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
          trydemo="#"
          learnmore="#"
        />
        <h4 className="text-center">Want to know more about our technology stack? Check out the Zerodha.tech blog.</h4>
        <Universe/>
      </>
    </div>
  );
}
export default ProductsPage;

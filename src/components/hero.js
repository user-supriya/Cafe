import React from "react";

import "../App.css";
function Hero() {
  return (
    <section className="bg-[url('./asset/overlay.png')] bg-cover bg-center h-screen flex items-center px-10 text-left ">
        <div className="mt-10 text-white ml-12 ">
          <div className="text-lg mb-[-8%] font-playfair">We've got your morning covered with

          </div>
          <div className=" font-clicker text-[1300%]">
            Coffee
          </div>
          <div className="text-lg font-playfair mt-[-6%] ">
            It is best to start your day with a cup of coffee. Discover the <br/>
          
              best flavours coffee you will ever have. We provide the best<br/> 
            for our  customers.
          
          </div>
          <div className=" font-bold ">
            <input className="mt-5  rounded-full bg-[#f9c06a] text-center text-black h-12 w-36 type=button" value="Order Now"/>
          </div>
        </div>
      </section>
  )
}
export default Hero;
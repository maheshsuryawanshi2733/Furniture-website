import React from 'react';
import { nutrientLists } from '../constants';

const DetailSection = () => {
  return (
    <section className="detail-section relative w-screen h-screen overflow-hidden">
      <img
        src="/images/big-img.png"
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        draggable={false}
      />

      {/* If you want content on top of the image, place it here */}
      <div className="flex md:flex-row flex-col justify-between md:px-10 px-5 mt-14 md:mt-0">
        <div className="relative inline-block md:translate-y-20">
           <div className="general-title relative flex flex-col justify-center items-center gap-24">
             <div className="overflow-hidden place-self-start">
              <h1>Its stills makes</h1>
             </div>
              <div className="detail-text-scroll place-self-start">
                <div className="bg-yellow-brown pb-5 md:pt-0 pt-3 md:px-5 px-3 inline-block">
                  <h2 className="text-milk-yellow">Your home Good</h2>
                </div>
              </div>
           </div>
        </div>

        <div className="flex md:justify-center items-center translate-y-5">
          <div className="md:max-w-xs max-w-md">
            <p className='text-lg md:text-right text-balance font-paragraph'> 
              Our furniture is mentally crafted To bring comfort, style and elegance to your living space
            </p>
          </div>

        </div>

        <div className="detail-box">
          <div className="list-wrapper">
            {
              nutrientLists.map((nutrient, index) => 
              <div key={index} className='relative flex-1 col-center'>
                <div>
                  <p className='md:text-lg font-paragraph'>{nutrient.label}:</p>
                  <p>up to</p>
                  <p className='text-xl md:text-2xl tracking-tighter font-bold '>{nutrient.amount}</p>
                </div>

              {
                index !== nutrientLists.length - 1 && (
                <div className='spacer-border' />
              )}
            </div>
                

              )}
          </div>
        </div>
        
      </div>
    </section>
  )
}

export default DetailSection
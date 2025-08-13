import React from 'react'
import Product from './Product'
import './slideProduct.css'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Autoplay, Navigation } from 'swiper/modules';
function SlideProduct({ data ,title}) {
    
  return (
    <div className='slide-product slide'>
        <div className="container">
            <div className="top-slide">
                <h2>{title}</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto, explicabo?</p>

            </div>
             <Swiper    autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }} loop={true} slidesPerView={5} navigation={true} modules={[Navigation ,Autoplay]} className="mySwiper">
                 
                 
                 {data.map((item)=>{
                    return(
                    <SwiperSlide><Product item ={item}/></SwiperSlide>
                    )
                 })}
                 
                 
       

              </Swiper>
            
        </div> {/**container */}
        
    </div>//slide-product
  )
}

export default SlideProduct
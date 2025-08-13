import React from 'react'

function ProductImages({product}) {
  return (
    
                <div className="imgs-item">
                    <div className="big-img">
                        <img id='big-img' src={product.images[0]} alt="" />
    
                    </div>
                    <div className="small-img">
                        {product.images.map((img,index)=>(
                            <img src={img} key={index} onClick={()=>document.getElementById('big-img').src=img}/>
                        ))}
                        
                    </div>    
                </div>
  )
}

export default ProductImages
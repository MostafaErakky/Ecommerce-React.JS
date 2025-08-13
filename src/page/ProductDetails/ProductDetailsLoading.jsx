import React from 'react'
import "./ProductDetails.css"
function ProductDetailsLoading() {
  return (
    <div className='loading-item'>
         <div className='item-details'>
         <div className="container">
           
             <div className="imgs-item skeltion">

                   
             </div>{/**imgs */}

             <div className="item-info">
                    <h5 className='loading-textDetailsItem skeltion'></h5>
                    <h5 className='loading-textDetailsItem skeltion'></h5>
                    <h5 className='loading-textDetailsItem skeltion'></h5>
                    <h5 className='loading-textDetailsItem skeltion'></h5>
                    <h5 className='loading-textDetailsItem skeltion'></h5>
             </div>  {/**item info */}      
        
         </div>{/**containe */}
     </div>{/**item details */}
    </div>
  )
}

export default ProductDetailsLoading
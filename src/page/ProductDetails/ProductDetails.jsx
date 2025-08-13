import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

import "./ProductDetails.css"


import SlideProduct from '../../component/slideProduct/SlideProduct'
import ProductDetailsLoading from './productDetailsLoading';
import SlideProductLoading from '../../component/slideProduct/SlideProductLoading';
import ProductImages from './ProductImages';
import ProductInfo from './ProductInfo';
import PageTransition from '../../component/PageTransition';

function ProductDetails() {
    const {id} = useParams()
    const[product,setProduct]=useState(null)
    
    const[relatedProducts,setRelatedproducts]=useState([])
    const[loadingRelatedProduct,setLoadingRelatedProduct]=useState(true)

    
    useEffect(()=>{
        const fetchProduct = async ()=>{
            try{
                const res = await fetch(`https://dummyjson.com/products/${id}`)
                const data = await res.json()
                setProduct(data)
                
            }catch(error){
                console.log(error)
            };
            
        }
        fetchProduct()
    },[id])

    
    
           
        useEffect(()=>{
            if(!product)return
            fetch(`https://dummyjson.com/products/category/${product.category}`)
            .then((res)=>res.json())
            .then((data)=>{
                setRelatedproducts(data.products)

            })
            .catch((error)=>console.error(error))
            .finally(()=>setLoadingRelatedProduct(false))
            
        },[product?.category])

        

            
        if (!product)return <p>Product Not Found</p> 

  return (
       <PageTransition key={id}>
           <div>
    
     {loadingRelatedProduct?(<ProductDetailsLoading/>):(
        <div className='item-details'>
        <div className="container">

                <ProductImages product={product}/>
                <ProductInfo product={product}/>    
        
        </div>{/**container */}
    </div>/**item details */
    )}
     

    {loadingRelatedProduct?(<SlideProductLoading/>):(
        <SlideProduct key={product.category} data={relatedProducts} title={product.category}/>
    )}

   </div> 
       </PageTransition>         

   
  )
}

export default ProductDetails
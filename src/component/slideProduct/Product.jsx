import React , { useContext } from 'react'
import { FaStar } from "react-icons/fa6";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import { FaCartPlus } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { FaShare } from "react-icons/fa";
import './slideProduct.css';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext} from '../context/CartContext';
import { FaCheck } from "react-icons/fa";
import toast from 'react-hot-toast';




 

function Product({item}) {

 const navigate =useNavigate()

 const {cartItems,addToCart,favorite,addToFav,removeItemFromFav}= useContext(CartContext)
 
 
 const isInCart =cartItems.some((e)=>e.id===item.id);

 const handelAddToCart =()=>{

    addToCart(item)
    toast.success(
        <div className="toastwrapper">
            <img src={item.images[0]} alt="" className='toast-image'/>
        
        <div className="tosat-content">
            <strong>{item.title}</strong>
            Added To Cart 
            <div>
                <button className='btn' onClick={()=>navigate("/Cart")}>View Cart</button>
            </div>

        </div>
        </div>
        ,{duration:3500}
    )
 }
 const isInFav =favorite.some((e)=>e.id===item.id);
 const handelAddToFav =()=>{
    
    if(isInFav) {
            removeItemFromFav(item.id)
             toast.success(`${item.title} Item removed from Favorite`)
    }
    else{addToFav(item)
      toast.success(`${item.title} Added To Favorite`)

    }
    
    
   
     
 }  
 
 
 
    
  return (
   
    <div className={`product ${isInCart?'in-cart':''}`}>
        <Link to={`/products/${item.id}`}>
        
        <span className='status-cart'><FaCheck />In Cart</span>
       
        <div className="img-product">
            <img src={item.images[0]} alt="" />
        </div>
        <p className='product-name'>{item.title}</p>
        <div className="stars">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaRegStarHalfStroke />
        </div>
        <p className='price'><span>{item.price}</span></p>
        </Link>
        <div className="icons">
            <span className='btn-addTOCart' onClick={handelAddToCart} ><FaCartPlus /></span>
            <span className={`${isInFav? "in-fav":""}`} onClick={handelAddToFav}><FaHeart /></span>
            <span><FaShare /></span>
        </div>

    </div>

   
  )
}

export default Product
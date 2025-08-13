import React, { useContext } from "react";
import { FaHeart, FaShare, FaStar } from "react-icons/fa6";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import { TiShoppingCart } from "react-icons/ti";
import { CartContext } from "../../component/context/CartContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";


function ProductInfo({ product }) {
  const { cartItems, addToCart,favorite,addToFav,removeItemFromFav } = useContext(CartContext);
  const isInCart = cartItems.some((e) => e.id === product.id);
  const navigate = useNavigate();
  const handelAddToCart = () => {
    addToCart(product);
    toast.success(
      <div className="toastwrapper">
        <img src={product.images[0]} alt="" className="toast-image" />

        <div className="tosat-content">
          <strong>{product.title}</strong>
          Added To Cart
          <div>
            <button className="btn" onClick={() => navigate("/Cart")}>
              View Cart
            </button>
          </div>
        </div>
      </div>,
      { duration: 3500 }
    );
  };
   const isInFav =favorite.some((e)=>e.id===product.id);
 const handelAddToFav =()=>{
    
    if(isInFav) {
            removeItemFromFav(product.id)
             toast.success(`${product.title} Item removed from Favorite`)
    }
    else{addToFav(product)
      toast.success(`${product.title} Added To Favorite`)

    }
    
    
   
     
 } 
  return (
    <div className="item-info">
      <h1 className="item-name">{product.title}</h1>
      <div className="stars">
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStarHalfStroke />
      </div>
      <p className="item-price">${product.price}</p>
      <h5>
        Brand : <span>{product.brand}</span>
      </h5>
      <p className="des">{product.description}</p>
      <h5 className="stock">
        <span>Hurry up only{product.stock} products left in stock</span>
      </h5>
      <button
        className={`btn ${isInCart ? "in-cart" : ""}`}
        onClick={handelAddToCart}
      >
       {isInCart?'Item In Cart':' Add To Cart'}
        <TiShoppingCart />
      </button>
      <div className="icons">
        <span  onClick={handelAddToFav} className={`${isInFav?"in-fav":""}`}>
          <FaHeart />
        </span>
        <span>
          <FaShare />
        </span>
      </div>
    </div>
  );
}

export default ProductInfo;

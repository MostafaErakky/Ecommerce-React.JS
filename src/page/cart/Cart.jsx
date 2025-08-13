import React, { useContext } from 'react'
import { CartContext } from '../../component/context/CartContext'
import { FaTrashAlt } from "react-icons/fa";
import "./cart.css"
import PageTransition from '../../component/PageTransition';

function Cart() {

    const {cartItems,increaseQuantity,decreaseQuantity,removeItem}=useContext(CartContext)
    
    
    const total = cartItems.reduce((acc,item)=>acc + item.price*item.quantity ,0)
    console.log(cartItems)

  return (
    <PageTransition>
        <div className="checkOut">
        <div className="order-summary">
            <h1>Order Summary</h1>

            <div className="items">
                {cartItems.length === 0?(<p>Your Cart Is empty.</p>):
                (cartItems.map((item,index)=>(
                    <div className="cart-item" key={index}>
                        <div className="img-item">
                           <div className="image">
                             <img src={item.images[0]} alt="" />
                           </div>
                        
                        <div className="content">
                            <h2>{item.title}</h2>
                            <p className='price'>{item.price}</p>

                             <div className="controls">
                            <button onClick={()=>decreaseQuantity(item.id)}>-</button>
                            <span className="quantity">{item.quantity}</span>
                            <button onClick={()=>increaseQuantity(item.id)}>+</button>
                            </div>
                        </div>

                       

                        </div>
                        <button className='delete-item' onClick={()=>removeItem(item.id)}><FaTrashAlt /></button>
                    </div>
                ))) 
                }
            </div>

            <div className="bottom-summary">
                <div className="shop-table">
                    <p>Total:</p>
                    <span className='total-checkout'>${total.toFixed(2)}</span>
                </div>
                <div className="btn-div">
                    <button type='submit'>Place Order</button>
                </div>

            </div>
        </div>

    </div>
    </PageTransition>
    
  )
}

export default Cart
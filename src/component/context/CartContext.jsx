
import { createContext, useEffect, useState } from "react"

  
export const CartContext = createContext();

export  function CartProvider({children}) {
        //fav
    const[favorite ,setFavorite]=useState(()=>{
    const savedFav =localStorage.getItem('favorite');
    return savedFav ? JSON.parse(savedFav): [];
})

const addToFav =(item)=>{
    setFavorite((prev)=>{
        if(prev.some((i)=>i.id===item.id))return prev;
        return[...prev,item]
    })
}
 useEffect(()=>{
    localStorage.setItem("favorite",JSON.stringify(favorite))
 },[favorite])



       //cart
    const[cartItems ,setCartItems]=useState(()=>{
    const savedCart =localStorage.getItem('cartItems');
    return savedCart?JSON.parse(savedCart): []
})
    //increase quantity
    const increaseQuantity =(id)=>{
        setCartItems(prevItem => prevItem.map(item =>
            item.id===id ?{...item ,quantity:item.quantity+1}:item
        ))
    }

    //decrease quantity
    const decreaseQuantity =(id)=>{
        setCartItems(prevItem => prevItem.map(item=>
            item.id===id && item.quantity > 1 ?{...item,quantity:item.quantity-1}:item
        ))
    }
    //remove item from cart
    const removeItem =(id)=>{
        setCartItems(prevItems => prevItems.filter(item =>item.id !== id))
    }
    //remove item from favorite
       const removeItemFromFav =(id)=>{
        setFavorite(prevItems => prevItems.filter(item =>item.id !== id))
    }

     const addToCart = (item)=>{
        setCartItems((prevItems)=>[...prevItems,{...item ,quantity: 1}])
    }

    useEffect(()=>{
        localStorage.setItem('cartItems',JSON.stringify(cartItems))
    },[cartItems])

     
  return (
   <CartContext.Provider value={{cartItems,addToCart,increaseQuantity,decreaseQuantity,removeItem,favorite,addToFav,removeItemFromFav}}>
    {children}

   </CartContext.Provider>
  )
}

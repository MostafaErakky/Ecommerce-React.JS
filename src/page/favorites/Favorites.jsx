import React, { useContext } from 'react'
import { CartContext } from '../../component/context/CartContext'
import PageTransition from '../../component/PageTransition'
import Product from '../../component/slideProduct/Product'


function Favorites() {

    const {favorite} =useContext(CartContext)
  return (
    <PageTransition>
        <div className="category-products fav-page">
            <div className="container">
                <div className="top-slide">
                    <h2>Your Favorites</h2>
                </div>
                {favorite.length == 0 ? (<h2>No products Favorites yet</h2>):(
                    <div className="products">
                       
                        { favorite.map(item =>(
                            <Product item ={item} key={item.id}/>
                        ))}
                    </div>
                )}
            </div>
        </div>
    </PageTransition>

  )
}

export default Favorites
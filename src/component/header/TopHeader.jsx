import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import logo from "../../img/icon.png"

import { FaRegHeart } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import './header.css'
import { CartContext } from '../context/CartContext';
import SearchBox from './SearchBox';

function TopHeader() {

        const {cartItems , favorite}= useContext(CartContext)
  return (
    <div className='top-header'>
        <div className="container">
              <Link className='logo' to="/"><img src={logo} alt='logo'/></Link>
                    <SearchBox/>
              <div className="header-icons">

                <div className="icon">
                  <Link to="/favorites">
                  <FaRegHeart />
                  <span className='count'>{favorite.length}</span>
                  </Link>
                </div>
                 <div className="icon">
                  <Link to="/Cart">
                  <TiShoppingCart />
                  <span className='count'>{cartItems.length}</span>
                  </Link>
                </div>
              </div>
    
            </div>

    </div>
  )
}

export default TopHeader
import React, { useEffect, useState } from 'react'
import { IoMdMenu } from "react-icons/io";
import { IoMdArrowDropdown } from "react-icons/io";
import { Link, useLocation } from 'react-router-dom';
import { PiSignInFill } from "react-icons/pi";
import { HiMiniUserPlus } from "react-icons/hi2";

const navLinks =[
  {title:"Home",link:"/"},
  {title:"About",link:"/about"},
  {title:"Accessories",link:"/accessories"},
  {title:"Bolg",link:"/bolg"},
  {title:"Contact",link:"/contact"},
  
  
]

function BtmHeader() {
  const [categories,setCategories] = useState([]);
  const location =useLocation();
  const [isCategoryOpen,setIsCategoryOpen]=useState(false);
  useEffect(()=>{
    setIsCategoryOpen(false)
  },[location])

  useEffect(()=>{
    fetch('https://dummyjson.com/products/categories')
    .then(res => res.json())
    .then((data)=> setCategories(data))
  },[])

  return (
    <div className='btm-header'>
      <div className="container">
        <nav className="nav">

          <div className="category-nav">
            <div className="category-btn" onClick={()=>setIsCategoryOpen(!isCategoryOpen)}>
              <IoMdMenu />
              <p>Browse Category</p>
              <IoMdArrowDropdown />
            </div>{/**category btn */}

            <div className={`category-nav-list ${isCategoryOpen?"active":""}`}>
              {categories.map((category,index)=><Link key={index} to={`/category/${category.slug}`}>{category.name}</Link>)}

            </div>{/**nav-list */}
            
            <div className="nav-links">
              {navLinks.map((link,index)=><li key={index} className={location.pathname=== link.link?"active":""}><Link to={link.link}>{link.title}</Link></li>)}
              

            </div>{/**nav-links */}


          </div>{/**categoty nav */}

        </nav>{/*nav */}

        <div className="regis-icons">
          <Link to="/"><PiSignInFill /></Link>
           <Link to="/"><HiMiniUserPlus /></Link>

        </div>
        
      </div> {/*container*/}

    </div>  //btm-header
  )
}

export default BtmHeader
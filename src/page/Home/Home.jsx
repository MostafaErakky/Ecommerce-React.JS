import React, { useEffect, useState } from 'react'
import HeroSlider from '../../component/header/HeroSlider'
import SlideProduct from '../../component/slideProduct/SlideProduct'
import './home.css'
import SlideProductLoading from '../../component/slideProduct/SlideProductLoading'
import PageTransition from '../../component/PageTransition'

  const categories =[
    "smartphones",
    "mobile-accessories",
    "laptops",
    "tablets",
    "sunglasses",
    "sports-accessories",
    "mens-watches",
  ]

function Home() {

    const [products,setProducts]=useState({})
    const [isLoading,setIsLoading]=useState(true)
      useEffect(()=>{

        const fetchProducts = async ()=>{
          try{
            const results = await Promise.all(
              categories.map(async(category)=>{
                const res = await fetch(`https://dummyjson.com/products/category/${category}`);
                const data = await res.json()
                return{[category] : data.products}
              })
            )

            const productsData =Object.assign({},...results)
            setProducts(productsData)


          }catch(error){
            console.error( "error fetching" , error)
          }finally{
            setIsLoading(false)
          }
          
        }
        fetchProducts()
      },[])

      // console.log(products)

  return (
    <PageTransition>
    <div>
        <HeroSlider/>


        {isLoading? (categories.map((category)=>(
        (<SlideProductLoading key={category}/>)
           )
            
      )):
        (categories.map((category)=>(
          <SlideProduct key={category} data = {products[category]}  title={category}/>
        )
            
      ))}
        
      
         
    </div>
    </PageTransition>
  )
}

export default Home


{/** */}
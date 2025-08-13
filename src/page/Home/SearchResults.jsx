import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import PageTransition from '../../component/PageTransition'
import SlideProductLoading from '../../component/slideProduct/SlideProductLoading'
import Product from '../../component/slideProduct/Product'

function SearchResults() {
    const query =new URLSearchParams(useLocation().search).get("query")
    const [results, setResults]=useState([])
    const [isLoading,setIsLoading]=useState(true)

    useEffect(()=>{
    const fetchResults =async()=>{
        try{
            const res =await fetch(`https://dummyjson.com/products/search?q=${query}`)

            const data =await res.json();
            setResults(data.products || [])
        }catch(error){
            console.error("search error",error);
            
        }finally{
            setIsLoading(false)
        }
    }
    if(query) fetchResults();
},[query])

console.log(results);

  return (
     <PageTransition>
      <div className="category-products">
        {isLoading ? (
          <SlideProductLoading key={query} />
        ) : results.length>0?((
          <div className="container">
            <div className="top-slide">
              <h2>Resuls for : {query}</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto,
                explicabo?
              </p>
            </div>
            <div className="products">
              {results.map((item, index) => (
                <Product item={item} key={index} />
              ))}
            </div>
          </div>
        )): (<h2>Results Not Found</h2>)}
      </div>
    </PageTransition>
  )
}

export default SearchResults
import React, { useEffect } from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { fetchProducts } from '../store/Slices/ProductSlice'

function ProductDetails() {
  const {items,loading,error}=useSelector(state=>state.Products)
  const dispatch=useDispatch()
  
  useEffect(()=>{
dispatch(fetchProducts())
  },[])
  if(loading){
    return <h1>Loading...</h1>
  }
  if(error){
    return <h1>{error}</h1>
  }
  return (
    <div>
      {
        items.map((v)=>(
          <div key={v.id}>
            <h1>{v.title}</h1>
            <img src={v.image} width="100px"/>
            <button>Add to cart</button>
            </div>
        ))
      }
    </div>
  )
}

export default ProductDetails
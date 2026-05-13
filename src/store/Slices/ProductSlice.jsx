import {createSlice,createAsyncThunk} from '@reduxjs/toolkit'
import axios from 'axios';

export const fetchProducts=createAsyncThunk(
  "fetchingproducts",
  async function(){
    const res=await axios.get("https://fakestoreapi.com/products")
    return res.data
  }
)
const ProductSlice=createSlice({
  name:"Products",
  initialState:{
    items:[],
    loading:false,
    error:''
  },
  extraReducers:
  (builder)=>{
    builder.addCase(fetchProducts.pending,(state,action)=>{
      state.loading=true
    })
    builder.addCase(fetchProducts.fulfilled,(state,action)=>{
      state.loading=false
      state.items=action.payload
    })
    builder.addCase(fetchProducts.rejected,(state,action)=>{
      state.loading=false
      state.error="Failed to fetch"
    })
  }
})

export default ProductSlice.reducer
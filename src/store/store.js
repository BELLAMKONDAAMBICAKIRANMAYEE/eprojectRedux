import { configureStore } from "@reduxjs/toolkit";
import ProductSlice from './Slices/ProductSlice'
import CartSlice from './Slices/CartSlice'
const store=configureStore({
    reducer:{
    Products:ProductSlice,
    cart:CartSlice
    }
})
export default store;
import React from 'react'

import { useSelector, useDispatch } from 'react-redux'

import { removeFromCart } from '../store/Slices/CartSlice'

function Cart() {

  const cartItems = useSelector(
    state => state.cart.cartItems
  )

  const dispatch = useDispatch()

  // Total Price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price,
    0
  )

  return (
    <div>

      <h1>Cart Page</h1>

      <h2>Total Items : {cartItems.length}</h2>

      <h2>
        Total Price : ₹ {totalPrice.toFixed(2)}
      </h2>

      {
        cartItems.map(item => (

          <div key={item.id}>

            <h3>{item.title}</h3>

            <img
              src={item.image}
              width="100"
            />

            <p>₹ {item.price}</p>

            <button
              onClick={() =>
                dispatch(removeFromCart(item.id))
              }
            >
              Remove
            </button>

          </div>

        ))
      }

    </div>
  )
}

export default Cart
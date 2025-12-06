import React, { useContext, useState } from 'react'
import './Cart.css'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router-dom';
const Cart = () => {

  const  {cartItems , food_list , removeFromCart , getTotalCartAmount , url ,val ,setVal} = useContext(StoreContext);

  const [input , setInput] = useState({
    promo:''
  }
  )

  const onSubmitHandle =(event)=>{
    event.preventDefault();
    setVal(60)
    setInput({ promo: "" });
  }

  const onChange=(event)=>{
    const value = event.target.value;
    const name = event.target.name;
    setInput({...input,[name]:value})
  }

  const navigate = useNavigate();
 
  return (
    <div className='cart'>
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Item</p>
          <p>Title</p>
          <p>Price</p>
          <p>Qunatity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((item,index)=>{
          if(cartItems[item._id]>0){
            return (
              <div key={item._id}>
                <div className='cart-items-title cart-items-item'>
                  <img src={url+"/images/"+item.image} alt="" />
                  <p>{item.name}</p>
                  <p>₹{item.price}</p>
                  <p>{cartItems[item._id]}</p>
                  <p>₹{item.price*cartItems[item._id]}</p>
                  <p onClick={()=>removeFromCart(item._id)} className='cross' >x</p>
                </div>
                <hr />
              </div>
            )
          }
        })}
      </div>
      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>
              ₹{getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Delivery fee</p>
              <p>
              ₹{getTotalCartAmount()===0?0:50}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Discount</p>
              <p>
              ₹{getTotalCartAmount()===0?0:val}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>
              ₹{getTotalCartAmount()===0?0:getTotalCartAmount()+50-val}</b>
            </div>
          </div>
            <button onClick={()=>navigate('/orders')} >PROCEED TO CHECKOUT</button>
        </div>
        <form  onSubmit={onSubmitHandle} className="cart-promocode">
          <p>If you have a promo code, Enter it here</p>
          <div className='cart-promocode-input'>
            <input name='promo' onChange={onChange} value={input.promo} type="text" placeholder='promo code' />
            <button type='submit' >Submit</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Cart

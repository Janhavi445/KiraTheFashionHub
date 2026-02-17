import React, { useMemo } from 'react'
import {useDispatch , UseSelector } from "react-redux";
import { useNavigate } from 'react-router-dom';


function Cart() {
 const dispatch = useDispatch();
 let navigate = useNavigate();
 const cartProducts=UseSelector((state)=>state.cart.cartProducts);
 const itemTotal = useMemo (()=>{
    return cartProducts.reduce(total , item => total + item.price * item.quantity  ,0 
    );
 } ,[cartProducts]);

 const deliverycharge = useMemo(
    ()=> (itemTotal >= 10000 ? 500:0),

    [itemTotal]
 );

}

export default Cart
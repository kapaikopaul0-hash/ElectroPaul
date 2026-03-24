import React, { useEffect, useState } from 'react'
import image from'../logo.svg'
import { Form, useLocation } from 'react-router-dom'
import axios from 'axios';

const Mpesapayment = () => {

  // declaring state variables
  const {product}= useLocation().state || {};
  const[phone,setPhone]=useState("")
  const[messages,setMessages] = useState("")
  const[error,setError]=useState("")



  // image url
  const img_url ="https://paulhyrax.alwaysdata.net/static/images/"

  // function for mpesa payment
  const handlesubmit = async(e)=>{
    e.preventDefault()
    setMessages("please wait as we process the transaction")

    try {
      // retrieving user and product details for submission
      const formData = new FormData()
      formData.append("phone",phone)
      formData.append("amount",phone.product_cost)

      // adding base url for mpesa payment request
      const response =await axios.post("https://paulhyrax.alwaysdata.net/api/mpesa_payment",formData)
      setMessages(response.data.message)

      
    } catch (error) {
      setError(error.messages)
      
    }
  }



  return (
    <div className='row justify-content-center mt-2'>
      <h3 className='btn btn-warning'><i>LIPA NA MPESA</i></h3>
      {messages}
      {error}

      {/* makepayment body */}
      <div className='col-md-6 card shadow m-2 p-4 card-margin mb-4'>
        <img src={img_url + product.product_photo} alt={product.product_photo} />
        <p><i>Product Name</i>:{product.product_name}</p>
        <p className='text-warning'>Ksh.{product.product_cost}</p>
        {/* mpesa payment form */}
        <form action="" onSubmit={handlesubmit}>
          <b><label><i>Phone Number</i></label></b>
          <input 
          type="tel" 
          placeholder='Enter phone number'
          className='form-control'
          onChange={(e)=>setPhone(e.target.value)}/><br/>

          <button type='submit' className='btn btn-primary'><i>Make Payment</i></button>

        </form>

      </div>
    </div>
  )
}

export default Mpesapayment
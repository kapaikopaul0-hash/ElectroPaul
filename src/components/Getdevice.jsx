
import React, { useEffect, useState } from 'react'
import image from '../logo.svg'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Mycarousel from './Mycarousel';

const Getdevice = () => {

  // declaring state variables
  const[products,setProducts]=useState([]);
  const[loading,setLoading]=useState("");
  const[error,setError]=useState("");

  // image URL
  const img_url="https://paulhyrax.alwaysdata.net/static/images/"
  // NAVIGATION
  const navigate=useNavigate()

  // function to call products
  const getproducts=async()=>{
      setLoading("Please wait as we retrieve products")
    try {
      const response=await axios.get("https://paulhyrax.alwaysdata.net/api/get_product_details")
      setProducts(response.data)
      setLoading("")
    } catch (error) {
      setError(error.message)
      
    }
  }


  // useeffect to retrieve products automatically
  useEffect(()=>{
    getproducts()
  },[]);
  return (
    <div className='row'>
          <h3>Available Products</h3>
          <Mycarousel/>
      {/* binding values */}
      {loading}
      {error}

      {/* designing the productscard */}

      {products.map((product)=>(
    <div className="col-md-3 justify-content-center mb-4"
     key={product.product_id}>
        <div className="card shadow card-margin"> 
          <img className="mt-2 product_img"src={img_url + product.product_photo} alt={product.product_photo} />


          {/* the product details */}
          <div className="card-body">
            <h5 className='mt-2'>{product.product_name}</h5>
            <p className='text-muted'>{product.product_description}</p>
            <b className="text-warning">ksh.{product.product_cost}</b>

            <button className='btn btn-dark mt-2 w-100'onClick={()=>navigate("/makePayment",{state:{product}})}>Purchase Now</button>
          </div>
        </div>
      </div>
     ))}
    </div>
  )
}

export default Getdevice
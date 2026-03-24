
import axios from 'axios'
import React,{useState} from 'react'
import { Link } from 'react-router-dom'

const Adddevice =() => {
      // declaring state variables
  const[product_name,setProductName]=useState("")
  const[product_description,setProductDescription]=useState("")
  const[product_cost,setProductCost]=useState("")
  const[product_photo,setProductPhoto]=useState("")
  // status messages
  const[loading,setLoading]=useState("")
  const[error,setError]=useState("")
  const[success,setSuccess]=useState("")
  // function to add product to database
  const handleSubmit=async(e)=>{
    e.preventDefault();
    
  setLoading("Please wait...")
  try {
    // Retrieving user Details
  const formData= new FormData();
  formData.append("product_name",product_name)
  formData.append("product_description",product_description)
  formData.append("product_cost",product_cost)
  formData.append("product_photo",product_photo)
  // Adding the base URL
  const response=await axios.post("https://paulhyrax.alwaysdata.net/api/add_product",formData);
  setLoading("")
  setSuccess(response.data.success)
  } catch (error) {
    setError(error.message)
    
  }
  }
  return (
    <div  className= "row justify-content-center">
      <div className="col-md-6 card shadow m-2 p-4"  id="adddevice-page">
          <h1><i>Add any Device</i></h1>
        {/* Binding values from Form */}
        {loading}<br/>
        {error}<br/>
        {success}<br/>
        <nav>
          <Link to="/" className="btn btn-dark">GET ALL PRODUCTS</Link><br/><br/>
        </nav>
        {/* form details */}
        <form onSubmit={handleSubmit}>
          <input type="text" 
          placeholder="Enter Product name"
          className="form-control"  
          onChange={(e)=>setProductName(e.target.value)}
          required/><br/>
          <textarea className="form-control"
           placeholder="Enter product description"
           onChange={(e)=>setProductDescription(e.target.value)}
              required></textarea><br/>
          <input type="number" 
          placeholder="Enter Product cost" 
          className="form-control"
          onChange={(e)=>setProductCost(e.target.value)}
          required /><br/>
          <input type="file"
           className="form-control" 
           onChange={(e)=>setProductPhoto(e.target.files[0])}
           required/><br/>
           

          {/* Add product button */}
          <input type="submit" 
          value="Add Product"
          className='btn btn-warning form-control'/>
        </form>

      </div>
    </div>
  )
}

export default  Adddevice

import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {

// declaring state variables
const[username,setUsername]=useState("")
const[email,setEmail]=useState("")
const[phone,setPhone]=useState("")
const[password,setPassword]=useState("")


// status Messages
const[loading,setLoading]=useState("")
const[error,setError]=useState("")
const[success,setSuccess]=useState("")
// function to submit
const handleSubmit=async(e)=>{
  e.preventDefault();
setLoading("Please wait...");
try {
// Retrieving user Details
const formData= new FormData();
formData.append("username",username)
formData.append("email",email)
formData.append("phone",phone)
formData.append("password",password)
// Adding the base URL
const response=await axios.post("https://paulhyrax.alwaysdata.net/api/signup",formData);
setSuccess(response.data.success)
setLoading("")
} catch (error) {
  setError(error.message)
}
}
  return (
    <div className="row justify-content-center">
        <div  className="col-md-6 card shadow m-2 p-4" id="signup">
              <h1 className='text-warning'><i>Sign Up</i></h1>
        <p className='text-warning'><i>Please fill this page to create an Account!</i></p>
        <hr />

        {/* Binding values from Form */}
        {loading}<br/>
        {error}<br/>
        {success}<br/>
        <form className="form" onSubmit={handleSubmit}>
          <fieldset>
          <input type="text" placeholder="Enter Username" className='form-control' onChange={(e)=>setUsername(e.target.value)}  required/><br/>
          <input type="email" placeholder="Enter Email" className='form-control' onChange={(e)=>setEmail(e.target.value)}  required /><br/>
          <input type="tel" placeholder="Enter Phone Number(+254xxxxxxxxx)" className='form-control'  onChange={(e)=>setPhone(e.target.value)}  required/><br/>
          <input type="password" placeholder="Enter Password" className='form-control'  onChange={(e)=>setPassword(e.target.value)}  required/><br/>
          
          
          <input type="submit" value="Submit" className='btn btn-warning form-control'/>
          
          </fieldset><br/>

        {/*Incase someone already has an account  */}
        <Link to='/signin'><i>Already have an Account?Login Here</i></Link>
        </form>
        </div>
    </div>
    

    
  )
}

export default Signup
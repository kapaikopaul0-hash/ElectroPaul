
import axios from 'axios'
import React,{useState} from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Signin = () => {
      // declaring state variables
    const[email,setEmail]=useState("")
    const[password,setPassword]=useState("")
   {/* status messages */}

       const[loading,setLoading]=useState("")
       const[error,setError]=useState("")
       const[success,setSuccess]=useState("")
       //navigation
       const navigate=useNavigate()

      const handleSignin=async(e)=>{
       e.preventDefault();
       setLoading("Please wait...");
        try{
                // Retrieving user Details
        const formData= new FormData();
        formData.append("email",email)
        formData.append("password",password)
     // Adding base URL
        const response=await axios.post("https://paulhyrax.alwaysdata.net/api/signin",formData);
        if(response.data.user){
          setSuccess(response.data.message)
          setLoading("")
          localStorage.setItem("user",JSON.stringify(response.data.user))
          //navigation on successfull signin
          navigate("/")
        }
        }catch(error){
        setError(error)
        }
        }
  return (
    <div  className="row justify-content-center " id="signin-image">
        <div className="col-md-6 card shadow m-2 p-4" id="signin-page">
             <h1><i>Sign in</i></h1>
       {/* Binding values from form */}
        {loading}<br/>
        {error}<br/>
        {success}<br/>


        <form onSubmit={handleSignin}>
          <input type="email" placeholder="Enter Email" className='form-control' onChange={(e)=>setEmail(e.target.value)}  required/><br/><br/>
          <input type="password" placeholder="Enter Password" className='form-control' onChange={(e)=>setPassword(e.target.value)}  required/><br/>
          <input type="submit" value="Login" className='btn btn-primary form-control'/>
          <p><Link to="/signup">Don't Have an Account?Sign up</Link></p>

        </form>
        </div>
    </div>
  )
}

export default Signin
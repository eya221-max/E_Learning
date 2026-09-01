import React, { useState } from 'react'
import NavBar from '../components/NavBar'
import axios from 'axios';
const Login = () => {
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")
  const handlelogin=async(event)=>{
    try {
      event.preventDefault()
        console.log("la valeur de l'email saisie est",email )
        console.log("la valeur de password saisie est",password )
        const response = await axios.post("http://localhost:3001/auth/login",{email,password})  
    } catch (error) {
        console.error("failed to connect",error)
    }
  }
  return (
    <div>
     <NavBar/>
      <div className="register">
    <div className="container-fluid">
      <div className="row row-eq-height">
        <div className="col-lg-6 nopadding">
          {/* Register */}
          <div className="register_section d-flex flex-column align-items-center justify-content-center">
            <div className="register_content text-center">
              <h1 className="search_title">Welcome back!</h1>
              <p className="register_text">Sign in to your account and continue your learning journey. Access your courses, track your progress, explore new learning opportunities, and keep developing your skills at your own pace. We’re happy to have you back and ready to help you achieve your learning goals.</p>
              <div className="button button_1 register_button mx-auto trans_200"><a href="#">Login</a></div>
            </div>
          </div>
        </div>
        <div className="col-lg-6 nopadding">
          
          <div className="search_section d-flex flex-column align-items-center justify-content-center">
            <div className="search_background" style={{backgroundImage: 'url(images/search_background.jpg)'}} />
            <div className="search_content text-center">
              <form id="search_form" className="search_form">
                <input id="search_form_category" className="input_field search_form_category" type="email" placeholder="Email" 
                value={email} onChange={(e)=> setEmail(e.target.value)}/>
                <input id="search_form_degree" className="input_field search_form_degree" type="password" placeholder="password" 
                value={password} onChange={(e)=> setPassword(e.target.value)} />
                <button id="search_submit_button" type="submit" className="search_submit_button trans_200" value="Submit" onClick={handlelogin}>Login</button>
              </form>
            </div> 
          </div>
        </div>
      </div>
    </div>
  </div>


    </div>
  )
}

export default Login
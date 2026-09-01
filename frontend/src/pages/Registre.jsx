import React, { useState } from 'react'
import NavBar from '../components/NavBar'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const Registre = () => {
    const [fullname,setfullname]=useState("")
   const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
     const [adresse,setadresse]=useState("")
      const [numberphone,setnumberphone]=useState("")
      const navigate=useNavigate()
   const handleregistre= async(event)=>{
    try {
      event.preventDefault()
      const response = await axios.post("http://localhost:3001/auth/registre",{fullname,email,password,adresse,numberphone})
      toast.success("registre successfully")
      navigate("/login")
      console.log("la valeur saisie est",{fullname,email,password,adresse,numberphone})
    } catch (error) {
      console.error("Failed to connect")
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
              <h1 className="search_title">Registre to access the application </h1>
              <p className="register_text">Create your account and take the first step toward achieving your learning goals. Join our e-learning platform to access a variety of courses, develop new skills, follow your progress, and learn at your own pace. Whether you are looking to improve your knowledge, gain new competencies, or advance your career, our platform provides you with the resources and tools you need to succeed.</p>
              <div className="button button_1 register_button mx-auto trans_200"><a href="#">register now</a></div>
            </div>
          </div>
        </div>
        <div className="col-lg-6 nopadding">
          {/* Search */}
          <div className="search_section d-flex flex-column align-items-center justify-content-center">
            <div className="search_background" style={{backgroundImage: 'url(images/search_background.jpg)'}} />
            <div className="search_content text-center">
              <form id="search_form" className="search_form" action="post">
                <input id="search_form_name" className="input_field search_form_name" type="text" placeholder="FullName" required="required" value={fullname} onChange={(e)=>setfullname(e.target.value)}/>
                <input id="search_form_category" className="input_field search_form_category" type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
                <input id="search_form_degree" className="input_field search_form_degree" type="password" placeholder="password" value={password} onChange={(e)=> setPassword(e.target.value)} />
                <input id="search_form_degree" className="input_field search_form_degree" type="text" placeholder="Adresse" value={adresse} onChange={(e)=> setadresse(e.target.value)}/>
                <input id="search_form_degree" className="input_field search_form_degree" type="text" placeholder="phoneNumber" value={numberphone} onChange={(e)=> setnumberphone(e.target.value)}/>
                <button id="search_submit_button" type="submit" className="search_submit_button trans_200" value="Submit" onClick={handleregistre}>Registre</button>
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

export default Registre
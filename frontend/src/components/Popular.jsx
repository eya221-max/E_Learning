import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Popular = () => {
  const [listeCours,setlisteCours]=useState([])
  const getAllCours= async()=>{
      try {
        const response = await axios.get("http://localhost:3001/cours/findAll")
        setlisteCours(response.data)
        console.log("liste des cours",response.data)
      } catch (error) {
        console.error("failed to get listeCours")
      }
    } 
  useEffect(()=>{
    getAllCours()  
  })
  return (
   <div>
  <div className="popular page_section">
    <div className="container">
      <div className="row">
        <div className="col">
          <div className="section_title text-center">
            <h1>Popular Courses</h1>
          </div>
        </div>
      </div>
      <div className="row course_boxes">
       {listeCours.map(i=>(
            <div className="col-lg-4 course_box">
          <div className="card">
            <img className="card-img-top" src="images/course_3.jpg" alt="https://unsplash.com/@dsmacinnes" />
            <div className="card-body text-center">
              <div className="card-title">{i.title}</div>
              <div className="card-text">{i.description}</div>
            </div>
            <div className="price_box d-flex flex-row align-items-center">
              <div className="course_author_image">
                <img src="images/author.jpg" alt="https://unsplash.com/@mehdizadeh" />
              </div>
              <div className="course_author_name">Michael Smith, <span>Author</span></div>
              <div className="course_price d-flex flex-column align-items-center justify-content-center"><span>$29</span></div>
            </div>
          </div>
        </div>
       ))}
        
      </div>
    </div>		
  </div>
</div>

  )
}

export default Popular
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


export const registeraction = createAsyncThunk(
    "user/register" , 
    async({email,password,fullname,adresse,numberphone},{rejectwithvalue})=>{
        try {
        const response = await axios.post("http://localhost:3001/auth/registre",{fullname,email,password,adresse,numberphone})
          return response.data

        } catch (error) {
            return rejectwithvalue(error.response.data.message)
        }
    }
)
export const loginaction = createAsyncThunk(
  "user/login",
  async({email,password},{rejectwithvalue})=>{
    try {
        const response = await axios.post("http://localhost:3001/auth/login",{email,password})  
         localStorage.setItem("accesstoken",response.data.tokens.accesstoken) // thotli token fi localstorage 
        console.log(response.data)
        localStorage.setItem("refreshtoken",response.data.tokens.refreshtoken) // thotli token fi localstorage 
        return response.data
        

    } catch (error) {
        return rejectwithvalue(error.response.data.message)
    }
  }
)
export const logoutaction = createAsyncThunk(
    "user/logout",
    async(_,{rejectwithvalue})=>{
    try {
    const accesstoken = localStorage.getItem("accesstoken")
    const response =await axios.get("http://localhost:3001/auth/logout", { headers: { Authorization: `Bearer ${accesstoken}` } },)
       localStorage.removeItem("accesstoken")
       localStorage.removeItem("refreshtoken")
      return response.data
    } catch (error) {
                return rejectwithvalue(error.response.data.message)

    }
}
)


  
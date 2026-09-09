import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios"

export const getaction= createAsyncThunk(
 "matiere/getAll",
     async( _ ,{rejectwithvalue})=>{
 try {
      const response = await axios.get("http://localhost:3001/matiere");
      return response.data
 } catch (error) {
        return rejectwithvalue(error.response.data.message)
 }
 }
)
export const addaction= createAsyncThunk(
 "matiere/add",
     async({name,description},{rejectwithvalue})=>{
        try {
            const accesstoken = localStorage.getItem("accesstoken")
            const response = await axios.post("http://localhost:3001/matiere",{name,description},{ headers: { Authorization: `Bearer ${accesstoken}` } }) // natiha type bearer mta3 token bech autoriser les routes w proteger les matieres stamil ```hethom 5ater kol utilisateur acccesstoken mte3ou
            return response.data
        } catch (error) {
            return rejectwithvalue(error.response.data.message)
        }

     }
)
export const deleteaction= createAsyncThunk(
 "matiere/delete",
     async(selectedmatiere,{rejectwithvalue})=>{ 
        try {
              const accesstoken = localStorage.getItem("accesstoken");
              const response = await axios.delete(
                `http://localhost:3001/matiere/${selectedmatiere}`,
                { headers: { Authorization: `Bearer ${accesstoken}` } },
              );
              return response.data;
        } catch (error) {
            return rejectwithvalue(error.response.data.message)
        }
     }
)
    export const updateaction= createAsyncThunk(
        "matiere/update",
            async({selectedmatiere,name,description},{rejectwithvalue})=>{
                try {
             const accesstoken = localStorage.getItem("accesstoken");
      const response=await axios.patch(`http://localhost:3001/matiere/${selectedmatiere}`
            , {name,description} 
            ,{headers:{Authorization:`Bearer ${accesstoken}`}})
            return response.data
                 }
                    catch (error) {
                        return rejectwithvalue(error.response.data.message)
                    }
                }
    )
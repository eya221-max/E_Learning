import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getcours= createAsyncThunk(
 "cours/getAll",
     async( _ ,{rejectwithvalue})=>{
 try {
      const response = await axios.get("http://localhost:3001/cours/findAll");
      return response.data
 } catch (error) {
        return rejectwithvalue(error.response.data.message)
 }
 }
)
export const addcours= createAsyncThunk(
 "cours/add",
     async(formData,{rejectWithValue})=>{
        try {
            const accesstoken = localStorage.getItem("accesstoken")
            const response = await axios.post("http://localhost:3001/cours/AddCours"
                ,formData
                ,{ headers: { Authorization: `Bearer ${accesstoken}` } }) // natiha type bearer mta3 token bech autoriser les routes w proteger les matieres stamil ```hethom 5ater kol utilisateur acccesstoken mte3ou
            return response.data
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || "Erreur lors de l'ajout du cours")
        }

     }
)
export const deletecours= createAsyncThunk(
 "cours/delete",
    async(selectedcours,{rejectWithValue})=>{ 
        try {
              const accesstoken = localStorage.getItem("accesstoken");
              const response = await axios.delete(
                `http://localhost:3001/cours/delete/${selectedcours}`,
                { headers: { Authorization: `Bearer ${accesstoken}` } },
              );
              return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || "Erreur lors de la suppression du cours")
        }
     }
    )
 export const updatecours= createAsyncThunk(
        "cours/update",
            async({selectedcours,formData},{rejectWithValue})=>{
                try {
             const accesstoken = localStorage.getItem("accesstoken");
      const response=await axios.patch(`http://localhost:3001/cours/Update/${selectedcours}`,formData
            ,{headers:{Authorization:`Bearer ${accesstoken}`}})
            return response.data
                 }
                    catch (error) {
                        return rejectWithValue(error.response?.data?.message || "Erreur lors de la modification du cours")
                    }
                }
            )
 export const findbycours=createAsyncThunk(
        "cours/findbycours",
            async({selectedcours},{rejectWithValue})=>{
                try {
                    const accesstoken = localStorage.getItem("accesstoken");
              const response=await axios.get(`http://localhost:3001/cours/FindByid/${selectedcours}`
               ,{headers:{Authorization:`Bearer ${accesstoken}`}})
            return response.data
                 }
                    catch (error) {
                        return rejectWithValue(error.response?.data?.message)
                    }
                }
            )
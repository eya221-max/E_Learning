import { createSlice } from "@reduxjs/toolkit"
import { addcours, deletecours, findbycours, getcours, updatecours } from "../actions/coursaction"

const initialState={
    error:null,
    isfetching:false,
    ListeCours:[],
}
const coursslice=createSlice({
    name:"cours",
    initialState,
    reducers:{}, // t9sima mil action wahda
    extraReducers:(builder)=>
{
    builder
    .addCase(getcours.pending,(state)=> // hethi l action en cours
        {
        state.isfetching=true  // 93id yelawej chnou bech neb3thou lel base 
        state.error=null 
        })
        .addCase(getcours.fulfilled,(state,{payload})=>   // laction succes
        {
        state.isfetching=false
        state.error=null
        state.ListeCours=payload  // retour de l API(liste matiere ili jebtha )
        })
        .addCase(getcours.rejected,(state,{payload})=>  // laction rejecte (error)
        {
        state.isfetching=false  
        state.error=payload
    })
     .addCase(addcours.pending,(state)=> // hethi l action en cours
        {
        state.isfetching=true  // 93id yelawej chnou bech neb3thou lel base 
        state.error=null 
        })
        .addCase(addcours.fulfilled,(state,{payload})=>   // laction succes
        {
        state.isfetching=false
        state.error=null
        })
        .addCase(addcours.rejected,(state,{payload})=>  // laction rejecte (error)
        {
        state.isfetching=false  
        state.error=payload
        })
     .addCase(deletecours.pending,(state)=> // hethi l action en cours
        {
        state.isfetching=true  // 93id yelawej chnou bech neb3thou lel base 
        state.error=null 
        })
        .addCase(deletecours.fulfilled,(state,{payload})=>   // laction succes
        {
        state.isfetching=false
        state.error=null
        })
        .addCase(deletecours.rejected,(state,{payload})=>  // laction rejecte (error)
        {
        state.isfetching=false  
        state.error=payload
        })
        
            .addCase(updatecours.pending,(state)=> // hethi l action en cours
            {
            state.isfetching=true  // 93id yelawej chnou bech neb3thou lel base 
            state.error=null 
            })
            .addCase(updatecours.fulfilled,(state,{payload})=>   // laction succes
            {
            state.isfetching=false
            state.error=null
            })
            .addCase(updatecours.rejected,(state,{payload})=>  // laction rejecte (error)
            {
            state.isfetching=false  
            state.error=payload
            })


            .addCase(findbycours.pending,(state)=> // hethi l action en cours
            {
            state.isfetching=true  // 93id yelawej chnou bech neb3thou lel base 
            state.error=null 
            })
            .addCase(findbycours.fulfilled,(state,{payload})=>   // laction succes
            {
            state.isfetching=false
            state.error=null
            })
            .addCase(findbycours.rejected,(state,{payload})=>  // laction rejecte (error)
            {
            state.isfetching=false  
            state.error=payload
            })

}}) 
export default coursslice.reducer
import { createSlice } from "@reduxjs/toolkit"
import { addaction, deleteaction, getaction, updateaction } from "../actions/matiereaction"


const initialState={
    error:null,
    isfetching:false,
    ListeMatiere:[],
}
const matiereslice=createSlice({
    name:"matiere",
    initialState,
    reducers:{}, // t9sima mil action wahda
    extraReducers:(builder)=>
{
    builder
    .addCase(getaction.pending,(state)=> // hethi l action en cours
    {
    state.isfetching=true  // 93id yelawej chnou bech neb3thou lel base 
    state.error=null 
    })
    .addCase(getaction.fulfilled,(state,{payload})=>   // laction succes
    {
    state.isfetching=false
    state.error=null
    state.ListeMatiere=payload  // retour de l API(liste matiere ili jebtha )
    })
    .addCase(getaction.rejected,(state,{payload})=>  // laction rejecte (error)
    {
    state.isfetching=false  
    state.error=payload
    })

    .addCase(addaction.pending,(state)=> // hethi l action en cours
    {
    state.isfetching=true  // 93id yelawej chnou bech neb3thou lel base 
    state.error=null 
    })
    .addCase(addaction.fulfilled,(state,{payload})=>   // laction succes
    {
    state.isfetching=false
    state.error=null
    state.ListeMatiere=payload  // retour de l API(liste matiere ili jebtha )
    })
    .addCase(addaction.rejected,(state,{payload})=>  // laction rejecte (error)
    {
    state.isfetching=false  
    state.error=payload
    })

    .addCase(deleteaction.pending,(state)=> // hethi l action en cours
    {
    state.isfetching=true  // 93id yelawej chnou bech neb3thou lel base 
    state.error=null 
    })
    .addCase(deleteaction.fulfilled,(state,{payload})=>   // laction succes
    {
    state.isfetching=false
    state.error=null
    })
    .addCase(deleteaction.rejected,(state,{payload})=>  // laction rejecte (error)
    {
    state.isfetching=false  
    state.error=payload
    })

    .addCase(updateaction.pending,(state)=> // hethi l action en cours
    {
    state.isfetching=true  // 93id yelawej chnou bech neb3thou lel base 
    state.error=null 
    })
    .addCase(updateaction.fulfilled,(state,{payload})=>   // laction succes
    {
    state.isfetching=false
    state.error=null
    })
    .addCase(updateaction.rejected,(state,{payload})=>  // laction rejecte (error)
    {
    state.isfetching=false  
    state.error=payload
    })


}
})
 export default matiereslice.reducer
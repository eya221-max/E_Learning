import { createSlice } from "@reduxjs/toolkit"
import { forgetpassword, getusers, loginaction, logoutaction, registeraction, resetpassword } from "../actions/useraction"

const initialState={
    error:null,
    isfetching:false,
    connecteduser:null,
}
const userslice=createSlice({
    name:"user",
    initialState,
    reducers:{}, // t9sima mil action wahda
    extraReducers:(builder)=>
{
builder
.addCase(getusers.pending,(state)=>
{
state.isfetching=true
state.error=null
})
.addCase(getusers.fulfilled,(state,{payload})=>
{
state.isfetching=false
state.error=null
state.connecteduser=payload
})
.addCase(getusers.rejected,(state,{payload})=>
{
state.isfetching=false
state.error=payload
})

.addCase(registeraction.pending,(state)=> // hethi l action en cours
{
state.isfetching=true  // 93id yelawej chnou bech neb3thou lel base 
state.error=null 
})
.addCase(registeraction.fulfilled,(state,{payload})=>   // laction succes
{
state.isfetching=false
state.error=null
state.connecteduser=payload  // retour de l API(utilisateur ili amil register)
})
.addCase(registeraction.rejected,(state,{payload})=>  // laction rejecte (error)
{
state.isfetching=false  
state.error=payload
})

.addCase(loginaction.pending,(state)=> // hethi l action en cours
{
state.isfetching=true  // 93id yelawej chnou bech neb3thou lel base 
state.error=null 
})
.addCase(loginaction.fulfilled,(state,{payload})=>   // laction succes
{
state.isfetching=false
state.error=null
state.connecteduser=payload  // retour de l API(utilisateur ili amil register)
})
.addCase(loginaction.rejected,(state,{payload})=>  // laction rejecte (error)
{
state.isfetching=false  
state.error=payload
})

.addCase(logoutaction.pending,(state)=> // hethi l action en cours
{
state.isfetching=true  // 93id yelawej chnou bech neb3thou lel base 
state.error=null 
})
.addCase(logoutaction.fulfilled,(state,{payload})=>   // laction succes
{
state.isfetching=false
state.error=null
state.connecteduser=null  // retour de l API(utilisateur ili amil register)
})
.addCase(logoutaction.rejected,(state,{payload})=>  // laction rejecte (error)
{
state.isfetching=false  
state.error=payload
})


.addCase(forgetpassword.pending,(state)=> // hethi l action en cours
{
state.isfetching=true  // 93id yelawej chnou bech neb3thou lel base 
state.error=null 
})
.addCase(forgetpassword.fulfilled,(state,{payload})=>   // laction succes
{
state.isfetching=false
state.error=null
})
.addCase(forgetpassword.rejected,(state,{payload})=>  // laction rejecte (error)
{
state.isfetching=false  
state.error=payload
})

.addCase(resetpassword.pending,(state)=> // hethi l action en cours
{
state.isfetching=true  // 93id yelawej chnou bech neb3thou lel base 
state.error=null 
})
.addCase(resetpassword.fulfilled,(state,{payload})=>   // laction succes
{
state.isfetching=false
state.error=null
})
.addCase(resetpassword.rejected,(state,{payload})=>  // laction rejecte (error)
{
state.isfetching=false  
state.error=payload
})
}
})

export default userslice.reducer // lezemni namil export userslice bel ta9simet mta3 action 
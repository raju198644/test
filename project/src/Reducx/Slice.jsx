import { createSlice } from "@reduxjs/toolkit";
import json from '../../db.json'
const initialState = {
    Data:[],
    jsondata:json
    
}
const Slice = createSlice({
    name:'Form',
    initialState,
    reducers:{
        register:(state,action)=>{
            state.Data.push(action.payload)
        }
    }
})
export default Slice.reducer;
export const {register} = Slice.actions
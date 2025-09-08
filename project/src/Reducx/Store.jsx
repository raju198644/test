import { configureStore } from "@reduxjs/toolkit";
import Rreducer from './Registerslice'
import Freducer from './Slice'
const Store = configureStore({
    reducer:{
        Form : Freducer,
        register : Rreducer
    }
})
export  default Store;
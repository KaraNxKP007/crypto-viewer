import {configureStore} from "@reduxjs/toolkit"
import slice_1_reducer from './slice1'

const stores=configureStore({
    reducer:{
        slice1:slice_1_reducer
    }
})

export default stores
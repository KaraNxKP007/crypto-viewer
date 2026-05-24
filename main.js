import React from "react"
import ReactDOM from "react-dom/client"

// import the store
import stores from './store'

// provider import
import {Provider} from "react-redux"


import Coin from './coin'


function App(){
    return(
        <>
            <Provider store={stores}>
                <Coin></Coin>
            </Provider>
        </>
    )
}
ReactDOM.createRoot(document.getElementById('root')).render(<App></App>)